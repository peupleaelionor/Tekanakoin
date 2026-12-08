-- Tekanakoin: champs agricoles et intentions mobile money.
-- À exécuter sur Supabase / Postgres une fois.

ALTER TABLE listings ADD COLUMN IF NOT EXISTS agri_category text;
ALTER TABLE listings ADD COLUMN IF NOT EXISTS quantity numeric(12,2);
ALTER TABLE listings ADD COLUMN IF NOT EXISTS unit text;
ALTER TABLE listings ADD COLUMN IF NOT EXISTS province text;
ALTER TABLE listings ADD COLUMN IF NOT EXISTS seller_type text;
ALTER TABLE listings ADD COLUMN IF NOT EXISTS quality text;
ALTER TABLE listings ADD COLUMN IF NOT EXISTS payment_methods text[] DEFAULT '{}';

CREATE TABLE IF NOT EXISTS mobile_money_intents (
  id text PRIMARY KEY,
  provider text NOT NULL,
  phone text NOT NULL,
  amount numeric(12,2) NOT NULL,
  currency text NOT NULL,
  listing_id text,
  status text NOT NULL DEFAULT 'pending_provider',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS mobile_money_intents_listing_id_idx
  ON mobile_money_intents (listing_id);
