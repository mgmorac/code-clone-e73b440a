-- Tracks who has purchased the Oráculo. One row per buyer (unique user_id).
-- has_oracle gates access to the gated app; RLS scopes every row to its owner.
CREATE TABLE IF NOT EXISTS public.oracle_purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  has_oracle boolean NOT NULL DEFAULT true,
  order_id text,
  amount numeric(10, 2),
  currency text DEFAULT 'USD',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT oracle_purchases_user_unique UNIQUE (user_id)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.oracle_purchases TO authenticated;
GRANT ALL ON public.oracle_purchases TO service_role;

ALTER TABLE public.oracle_purchases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Buyers read own oracle purchase"
  ON public.oracle_purchases FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Buyers upsert own oracle purchase"
  ON public.oracle_purchases FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Buyers update own oracle purchase"
  ON public.oracle_purchases FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);