import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

export type AuthUser = { id: string; email: string };

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return;
        const u = data.session?.user;
        setUser(u ? { id: u.id, email: u.email ?? "" } : null);
      })
      .finally(() => active && setLoading(false));

    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      const u = session?.user;
      setUser(u ? { id: u.id, email: u.email ?? "" } : null);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) throw new Error(traducirError(error.message));
    return true;
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(traducirError(error.message));
    return true;
  }, []);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
  }, []);

  return { user, loading, signUp, signIn, signOut };
}

/** Check oracle access for the current signed-in user (RLS-scoped). */
export async function checkOracleAccess(): Promise<boolean> {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return false;
  const { data: row } = await supabase
    .from("oracle_purchases")
    .select("has_oracle")
    .eq("user_id", u.user.id)
    .maybeSingle();
  return Boolean(row?.has_oracle);
}

/** Record a paid order for the current signed-in user (RLS allows own insert). */
export async function recordOraclePurchase(opts: {
  orderId: string;
  amount?: number;
  currency?: string;
}): Promise<boolean> {
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return false;
  const { error } = await supabase.from("oracle_purchases").upsert(
    {
      user_id: u.user.id,
      has_oracle: true,
      order_id: opts.orderId,
      amount: opts.amount ?? null,
      currency: opts.currency ?? "USD",
    },
    { onConflict: "user_id" },
  );
  return !error;
}

function traducirError(msg: string): string {
  const m = msg.toLowerCase();
  if (m.includes("invalid login")) return "Email o contraseña incorrectos.";
  if (m.includes("user already")) return "Ya existe una cuenta con este email.";
  if (m.includes("email not confirmed"))
    return "Revisa tu email para confirmar tu cuenta antes de ingresar.";
  if (m.includes("password")) return "La contraseña es incorrecta.";
  return "Algo salió mal. Intenta de nuevo.";
}
