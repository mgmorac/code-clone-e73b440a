// Server-only helper: provisions a buyer's account after a successful payment.
// Uses the admin client (bypasses RLS) to create the user and record the
// purchase, so the buyer does not need to sign up before paying.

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
};

/**
 * Create the buyer's account (if it does not yet exist) from the email/name
 * they entered in the payment form, record their oracle purchase against it,
 * and send them a setup email so they can finish configuring their password.
 *
 * - New buyer: createUser sends an invite email with a link to set a password
 *   and confirm the account.
 * - Existing buyer: generateLink (recovery) sends a link to set a new password,
 *   and returns their id so we can record the purchase.
 */
export async function provisionOracleBuyer(input: ProvisionInput): Promise<ProvisionResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const email = input.email.trim().toLowerCase();
  let userId: string | null = null;
  let created = false;
  let existing = false;

  const { data: newUser, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    email_confirm: false,
    ...(input.name ? { user_metadata: { full_name: input.name } } : {}),
  });

  if (newUser?.user?.id) {
    userId = newUser.user.id;
    created = true;
  } else if (error) {
    existing = true;
    const link = await supabaseAdmin.auth.admin
      .generateLink({ type: "recovery", email })
      .catch(() => null);
    const u = (link as unknown as { data?: { user?: { id?: string } } })?.data?.user;
    if (u?.id) userId = u.id;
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
