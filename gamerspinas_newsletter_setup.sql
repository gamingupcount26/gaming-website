-- Run in your own Supabase project's SQL Editor. No public subscriber reads.
CREATE TABLE IF NOT EXISTS public.gamerspinas_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.gamerspinas_subscribers ADD COLUMN IF NOT EXISTS name text NOT NULL DEFAULT '';
ALTER TABLE public.gamerspinas_subscribers ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.gamerspinas_subscribers FROM anon, authenticated;

DROP FUNCTION IF EXISTS public.subscribe_gamerspinas(text);

CREATE OR REPLACE FUNCTION public.subscribe_gamerspinas(subscriber_name text, subscriber_email text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  normalized_name text := regexp_replace(trim(subscriber_name), '\s+', ' ', 'g');
  normalized_email text := lower(trim(subscriber_email));
BEGIN
  IF normalized_name IS NULL OR length(normalized_name) = 0 OR length(normalized_name) > 100 THEN
    RAISE EXCEPTION 'Please enter a valid name';
  END IF;
  IF length(normalized_email) > 254 OR normalized_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' THEN
    RAISE EXCEPTION 'Invalid email';
  END IF;
  INSERT INTO public.gamerspinas_subscribers(name, email)
  VALUES(normalized_name, normalized_email)
  ON CONFLICT(email) DO UPDATE SET name = EXCLUDED.name;
END;
$$;
REVOKE ALL ON FUNCTION public.subscribe_gamerspinas(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.subscribe_gamerspinas(text, text) TO anon, authenticated;