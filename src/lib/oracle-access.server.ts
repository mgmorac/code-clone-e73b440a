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

  // --- New buyer: invite (creates account + sends the setup email) ---
  const { data: invited, error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(
    email,
    {
      ...(input.name ? { data: { full_name: input.name } } : {}),
      ...(redirectTo ? { redirectTo } : {}),
    },
  );

  if (invited?.user?.id) {
    userId = invited.user.id;
    created = true;
    emailSent = true;
  } else if (inviteError) {
    // --- Existing buyer: look up their id and send a recovery email ---
    existing = true;
    const link = await supabaseAdmin.auth.admin
      .generateLink({ type: "recovery", email })
      .catch(() => null);
    const u = (link as unknown as { data?: { user?: { id?: string } } })?.data?.user;
    if (u?.id) {
      userId = u.id;
      // The legacy provisioning path created buyers without confirming their
      // email. Confirm it now so the recovery email is deliverable.
      await supabaseAdmin.auth.admin
        .updateUserById(u.id, { email_confirm: true })
        .catch(() => null);
    }

    // generateLink does not send an email on its own; trigger the recovery
    // email so the buyer gets a link to set their password.
    const { error: recoverError } = await supabaseAdmin.auth
      .resetPasswordForEmail(email, redirectTo ? { redirectTo } : undefined)
      .catch(() => ({ error: new Error("recover failed") }) as { error: Error });
    if (!recoverError) emailSent = true;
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

  return { ok: true, created, existing, emailSent };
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
  } else if (createError) {
    // Account already exists — update its password and confirm the email.
    existing = true;
    const { data: list } = await supabaseAdmin.auth.admin
      .listUsers({ page: 1, perPage: 1 })
      .catch(() => ({ data: null }));
    // Look up the user by email via generateLink (returns user id without sending email)
    const link = await supabaseAdmin.auth.admin
      .generateLink({ type: "recovery", email })
      .catch(() => null);
    const u = (link as unknown as { data?: { user?: { id?: string } } })?.data?.user;
    if (u?.id) {
      userId = u.id;
      await supabaseAdmin.auth.admin.updateUserById(u.id, {
        password: input.password,
        email_confirm: true,
      });
    } else {
      return { ok: false, created: false, existing: true, error: "No se pudo crear tu cuenta." };
    }
    void list;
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
        "No encontramos una cuenta con ese correo. ¿Lo escribiste bien? Si aún no creaste tu cuenta al pagar, vuelve al enlace de gracias que te llegó tras pagar.",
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
    return { ok: false, error: "No pudimos actualizar tu acceso. Intenta de nuevo." };
  }

  return { ok: true };
}
