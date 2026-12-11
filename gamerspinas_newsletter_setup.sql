-- Run in your own Supabase project's SQL Editor. No public subscriber reads.
CREATE TABLE IF NOT EXISTS public.gamerspinas_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.gamerspinas_subscribers ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.gamerspinas_subscribers FROM anon, authenticated;
CREATE OR REPLACE FUNCTION public.subscribe_gamerspinas(subscriber_email text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE normalized text := lower(trim(subscriber_email));
BEGIN
  IF length(normalized) > 254 OR normalized !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' THEN
    RAISE EXCEPTION 'Invalid email';
  END IF;
  INSERT INTO public.gamerspinas_subscribers(email) VALUES(normalized) ON CONFLICT(email) DO NOTHING;
END;
$$;
REVOKE ALL ON FUNCTION public.subscribe_gamerspinas(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.subscribe_gamerspinas(text) TO anon, authenticated;
