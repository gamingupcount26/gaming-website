-- ============================================================
-- GAMERSPINAS ADMIN / CMS SETUP
-- Run once in your own Supabase project's SQL Editor (top to bottom).
-- Safe to run again.
-- ============================================================

-- 1. ROLES ---------------------------------------------------
DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin','editor','user');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can view their own roles" ON public.user_roles;
CREATE POLICY "Users can view their own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (user_id = (select auth.uid()));

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;

-- 2. CONTENT (one table for News, Reviews, Features, Esports, Guides) ----
CREATE TABLE IF NOT EXISTS public.blogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  excerpt text,
  content text,
  featured_image text,
  category text NOT NULL DEFAULT 'Game News',
  tags text[] DEFAULT '{}',
  status text NOT NULL DEFAULT 'draft',
  is_featured boolean DEFAULT false,
  view_count integer DEFAULT 0,
  author_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  author_name text,
  meta_title text,
  meta_description text,
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS section text NOT NULL DEFAULT 'news';
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS details jsonb NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS author_name text;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS theme text;
ALTER TABLE public.blogs ADD COLUMN IF NOT EXISTS custom_css text;
CREATE INDEX IF NOT EXISTS blogs_section_status_idx ON public.blogs (section, status, published_at DESC);

GRANT SELECT ON public.blogs TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.blogs TO authenticated;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read published blogs" ON public.blogs;
DROP POLICY IF EXISTS "Authenticated users can manage their own blogs" ON public.blogs;
DROP POLICY IF EXISTS "Admins can manage all blogs" ON public.blogs;
DROP POLICY IF EXISTS "Admins can view all blogs" ON public.blogs;
DROP POLICY IF EXISTS "Public reads published content" ON public.blogs;
DROP POLICY IF EXISTS "Readers and admins read content" ON public.blogs;
DROP POLICY IF EXISTS "Admins create content" ON public.blogs;
DROP POLICY IF EXISTS "Admins edit content" ON public.blogs;
DROP POLICY IF EXISTS "Admins delete content" ON public.blogs;

CREATE POLICY "Public reads published content" ON public.blogs
  FOR SELECT TO anon USING (status = 'published');
CREATE POLICY "Readers and admins read content" ON public.blogs
  FOR SELECT TO authenticated USING (status = 'published' OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins create content" ON public.blogs
  FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins edit content" ON public.blogs
  FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete content" ON public.blogs
  FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE OR REPLACE FUNCTION public.increment_view_count(blog_id uuid)
RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path = public
AS $$ UPDATE public.blogs SET view_count = coalesce(view_count,0) + 1 WHERE id = blog_id AND status = 'published' $$;
GRANT EXECUTE ON FUNCTION public.increment_view_count(uuid) TO anon, authenticated;

-- 3. IMAGE UPLOADS (public "media" bucket; only admins upload/delete) ----
INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Anyone can view media" ON storage.objects;
DROP POLICY IF EXISTS "Admins upload media" ON storage.objects;
DROP POLICY IF EXISTS "Admins update media" ON storage.objects;
DROP POLICY IF EXISTS "Admins delete media" ON storage.objects;
CREATE POLICY "Anyone can view media" ON storage.objects FOR SELECT USING (bucket_id = 'media');
CREATE POLICY "Admins upload media" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update media" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'media' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete media" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'media' AND public.has_role(auth.uid(), 'admin'));

-- 4. MAKE YOURSELF ADMIN -------------------------------------
-- First create your account on the site's /auth page, then replace the
-- email below with yours and run just this statement:
--
-- INSERT INTO public.user_roles (user_id, role)
-- SELECT id, 'admin' FROM auth.users WHERE email = 'you@example.com'
-- ON CONFLICT DO NOTHING;
