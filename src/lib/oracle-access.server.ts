// Server-only helper: provisions a buyer's account after a successful payment.
// Uses the admin client (bypasses RLS) to create the user and record the
// purchase, so the buyer does not need to sign up before paying.

import { getRequest } from "@tanstack/react-start/server";

export type ProvisionInput = {
  email: string;
  name?: string | undefined;
  orderId: string;
  amount?: number | undefined;
  currency?: string | undefined;
};

export type ProvisionResult = {
  ok: boolean;
  created: boolean;
  existing: boolean;
  emailSent: boolean;
  /**
   * One-time magic-link token for an account created in this very call, so the
   * buyer lands already signed in right after paying — no password step.
   */
  tokenHash?: string | null;
};

export type PasswordProvisionInput = {
  email: string;
  name?: string | undefined;
  password: string;
  orderId: string;
  amount?: number | undefined;
  currency?: string | undefined;
};

export type PasswordProvisionResult = {
  ok: boolean;
  created: boolean;
  existing: boolean;
  error?: string | undefined;
};

/**
 * Resolve the public origin from the current request so invite/recovery links
 * land back on this app's /auth page (where the set-password flow lives).
 */
function originFromRequest(): string | null {
  try {
    const req = getRequest();
    if (!req || !req.url) return null;
    const url = new URL(req.url);
    return `${url.protocol}//${url.host}`;
  } catch {
    return null;
  }
}

type AuthErrorLike = { message?: string | undefined; code?: string | undefined };

/** Did createUser fail only because the account already exists? */
function isAlreadyRegistered(error: AuthErrorLike): boolean {
  const msg = (error.message ?? "").toLowerCase();
  const code = (error.code ?? "").toLowerCase();
  return (
    code === "email_exists" ||
    code === "user_already_exists" ||
    msg.includes("already been registered") ||
    msg.includes("already registered") ||
    msg.includes("already exists")
  );
}

/**
 * Translate an auth-provider error into something the buyer can act on.
 *
 * The most common failure in this flow is Cloud's leaked-password protection
 * rejecting a weak password. That used to surface as a dead-end "intenta de
 * nuevo" message, so the buyer could never get in. Now she is told exactly
 * what to change.
 */
function mapAuthError(error: AuthErrorLike): string {
  const msg = (error.message ?? "").toLowerCase();
  const code = (error.code ?? "").toLowerCase();
  console.error("[oracle-access] auth error:", code, error.message);

  if (
    code === "weak_password" ||
    msg.includes("weak") ||
    msg.includes("easy to guess") ||
    msg.includes("pwned") ||
    msg.includes("leaked") ||
    msg.includes("compromised")
  ) {
    return "Esa contraseña es demasiado común o aparece en filtraciones. Elige una más fuerte: al menos 8 caracteres, con letras y números (mejor si sumas una mayúscula y un símbolo).";
  }
  if (msg.includes("longer than 72") || msg.includes("maximum")) {
    return "Tu contraseña es demasiado larga. Usa entre 8 y 72 caracteres, con letras y números.";
  }
  if (msg.includes("at least") || msg.includes("too short") || msg.includes("length")) {
    return "Tu contraseña es demasiado corta. Usa al menos 8 caracteres, con letras y números.";
  }
  if (msg.includes("rate limit") || msg.includes("too many") || code.includes("rate")) {
    return "Hicimos muchos intentos seguidos. Espera un minuto y vuelve a intentar.";
  }
  if (msg.includes("invalid") && msg.includes("email")) {
    return "Ese correo no parece válido. Revísalo e intenta de nuevo.";
  }
  return "No pudimos guardar tu contraseña. Prueba con una más fuerte: al menos 8 caracteres, con letras y números (mejor si sumas una mayúscula y un símbolo).";
}

/**
 * Create the buyer's account (if it does not yet exist) from the email/name
 * they entered in the payment form, record their oracle purchase against it,
 * and send them a setup email so they can set their password and sign in.
 *
 * - New buyer: inviteUserByEmail creates the account AND sends an invite email
 *   with a link to set a password. (createUser does NOT send any email.)
 * - Existing buyer: generateLink recovers their id (no email), then
 *   resetPasswordForEmail sends a recovery/setup email.
 */
export async function provisionOracleBuyer(input: ProvisionInput): Promise<ProvisionResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const email = input.email.trim().toLowerCase();
  const redirectTo = (() => {
    const origin = originFromRequest();
    return origin ? `${origin}/auth` : undefined;
  })();

  let userId: string | null = null;
  let created = false;
  let existing = false;
  let emailSent = false;

  // 1) Create the account WITHOUT depending on email delivery. Cloud's email
  //    sender is rate-limited, and an invite that fails to send can leave the
  //    buyer with no account at all. createUser always creates it; the buyer
  //    chooses her own password on /gracias.
  // NOTE: Cloud rejects passwords longer than 72 characters, so this must stay
  // short. "Diva-" + one UUID = 41 chars. (Two UUIDs = 77 → createUser failed
  // silently and no buyer ever got an account.)
  const throwaway = `Diva-${crypto.randomUUID()}`;
  const { data: createdData, error: createError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password: throwaway,
    email_confirm: true,
    ...(input.name ? { user_metadata: { full_name: input.name } } : {}),
  });

  if (createdData?.user?.id) {
    userId = createdData.user.id;
    created = true;
  } else if (createError && !isAlreadyRegistered(createError)) {
    // Never swallow an unexpected failure: it means the buyer has no account.
    console.error(
      "[oracle-access] createUser failed:",
      createError.code,
      createError.message,
      createError.status,
    );
  }

  if (userId) {
    /* account ready */
  } else if (createError && isAlreadyRegistered(createError)) {
    // --- Existing buyer: reuse the account, never touch her password here ---
    existing = true;
    const link = await supabaseAdmin.auth.admin
      .generateLink({ type: "recovery", email })
      .catch(() => null);
    const u = (link as unknown as { data?: { user?: { id?: string } } })?.data?.user;
    if (u?.id) {
      userId = u.id;
      // Legacy provisioning created buyers without confirming their email.
      // Confirm it now so sign-in and recovery emails work.
      await supabaseAdmin.auth.admin
        .updateUserById(u.id, { email_confirm: true })
        .catch(() => null);
    }
  }

  if (userId) {
    await supabaseAdmin.from("oracle_purchases").upsert(
      {
        user_id: userId,
        has_oracle: true,
        order_id: input.orderId,
        amount: input.amount ?? null,
        currency: input.currency ?? "USD",
      },
      { onConflict: "user_id" },
    );
  }

  // 2) One-step access: a freshly created account gets a one-time magic-link
  //    token so the buyer lands signed in right after paying, with no password
  //    to create. It is only issued for accounts created in THIS call, so it
  //    can never be used to take over an existing buyer's account.
  let tokenHash: string | null = null;
  if (created && userId) {
    const link = await supabaseAdmin.auth.admin
      .generateLink({ type: "magiclink", email })
      .catch(() => null);
    tokenHash =
      (link as unknown as { data?: { properties?: { hashed_token?: string } } } | null)?.data
        ?.properties?.hashed_token ?? null;
  }

  // 3) Best-effort welcome email with the access link. Access never depends on
  //    it: the buyer is already signed in when she lands on /gracias.
  if (created) {
    try {
      const { error: mailError } = await supabaseAdmin.auth.resetPasswordForEmail(
        email,
        redirectTo ? { redirectTo } : undefined,
      );
      if (!mailError) emailSent = true;
    } catch {
      /* ignore — email is a bonus, not the access path */
    }
  }

  return { ok: Boolean(userId), created, existing, emailSent, tokenHash };
}

/**
 * Provision a buyer with a password they choose on the /gracias page — no
 * email round-trip required. Creates the account (or reuses an existing one)
 * with the chosen password, confirms the email, records the purchase, and
 * returns so the client can sign in immediately.
 */
export async function provisionOracleBuyerWithPassword(
  input: PasswordProvisionInput,
): Promise<PasswordProvisionResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const email = input.email.trim().toLowerCase();

  let userId: string | null = null;
  let created = false;
  let existing = false;

  // Try to create the account with the chosen password.
  const { data: created2, error: createError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password: input.password,
    email_confirm: true,
    ...(input.name ? { user_metadata: { full_name: input.name } } : {}),
  });

  if (created2?.user?.id) {
    userId = created2.user.id;
    created = true;
  } else if (createError && isAlreadyRegistered(createError)) {
    // Account already exists. Only a buyer may set a password through this
    // endpoint — never let it reset the password of an account that never
    // purchased the oracle.
    existing = true;
    const link = await supabaseAdmin.auth.admin
      .generateLink({ type: "recovery", email })
      .catch(() => null);
    const u = (link as unknown as { data?: { user?: { id?: string } } })?.data?.user;
    if (!u?.id) {
      return { ok: false, created: false, existing: true, error: "No se pudo crear tu cuenta." };
    }
    const { data: purchase } = await supabaseAdmin
      .from("oracle_purchases")
      .select("has_oracle")
      .eq("user_id", u.id)
      .maybeSingle();
    if (!purchase?.has_oracle) {
      return {
        ok: false,
        created: false,
        existing: true,
        error: "Este correo ya tiene una cuenta, pero no una compra del oráculo asociada.",
      };
    }
    userId = u.id;
    const { error: pwError } = await supabaseAdmin.auth.admin.updateUserById(u.id, {
      password: input.password,
      email_confirm: true,
    });
    if (pwError) {
      return { ok: false, created: false, existing: true, error: mapAuthError(pwError) };
    }
  } else if (createError) {
    // Could not create the account for a reason we can explain (weak password,
    // invalid email, rate limit…). Never swallow it into a generic failure.
    return { ok: false, created: false, existing: false, error: mapAuthError(createError) };
  }

  if (userId) {
    await supabaseAdmin.from("oracle_purchases").upsert(
      {
        user_id: userId,
        has_oracle: true,
        order_id: input.orderId,
        amount: input.amount ?? null,
        currency: input.currency ?? "USD",
      },
      { onConflict: "user_id" },
    );
  }

  return { ok: true, created, existing };
}

export type RecoverInput = {
  email: string;
  password: string;
};

export type RecoverResult = {
  ok: boolean;
  error?: string | undefined;
};

/**
 * Recover access for a buyer who paid but can't get back to /gracias and
 * whose setup email never arrived. Verifies server-side (via admin) that a
 * purchase exists for this email, then sets a new password so the buyer can
 * sign in immediately — no email round-trip required.
 */
export async function recoverOracleAccess(input: RecoverInput): Promise<RecoverResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const email = input.email.trim().toLowerCase();

  // Look up the user by email without sending any email.
  const link = await supabaseAdmin.auth.admin
    .generateLink({ type: "recovery", email })
    .catch(() => null);
  const u = (link as unknown as { data?: { user?: { id?: string } } })?.data?.user;
  if (!u?.id) {
    return {
      ok: false,
      error:
        "No encontramos una cuenta con ese correo. Revísalo bien. Si compraste con este correo y aun así no aparece, responde al correo de tu recibo de compra y activamos tu acceso a mano en minutos.",
    };
  }

  // Verify this user actually paid for the oracle.
  const { data: row } = await supabaseAdmin
    .from("oracle_purchases")
    .select("has_oracle")
    .eq("user_id", u.id)
    .maybeSingle();
  if (!row?.has_oracle) {
    return {
      ok: false,
      error:
        "Este correo no tiene una compra del oráculo asociada. Si compraste con otro correo, úsalo aquí.",
    };
  }

  // Set the new password and confirm the email so they can sign in right away.
  const { error } = await supabaseAdmin.auth.admin.updateUserById(u.id, {
    password: input.password,
    email_confirm: true,
  });
  if (error) {
    return { ok: false, error: mapAuthError(error) };
  }

  return { ok: true };
}
