-- ============================================================
-- ASHIA BLOG PLATFORM - FULL SETUP (run once, top to bottom)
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
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can view their own roles" ON public.user_roles;
CREATE POLICY "Users can view their own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;

-- 2. CATEGORIES ----------------------------------------------
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
GRANT SELECT ON public.categories TO anon, authenticated;
GRANT ALL ON public.categories TO service_role;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can read categories" ON public.categories;
CREATE POLICY "Anyone can read categories" ON public.categories
  FOR SELECT TO anon, authenticated USING (true);

-- 3. LOCATIONS -----------------------------------------------
CREATE TABLE IF NOT EXISTS public.locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  region TEXT,
  type TEXT DEFAULT 'city',
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
GRANT SELECT ON public.locations TO anon, authenticated;
GRANT ALL ON public.locations TO service_role;
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can read locations" ON public.locations;
CREATE POLICY "Anyone can read locations" ON public.locations
  FOR SELECT TO anon, authenticated USING (true);

-- 4. TAGS ----------------------------------------------------
CREATE TABLE IF NOT EXISTS public.tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
GRANT SELECT ON public.tags TO anon, authenticated;
GRANT ALL ON public.tags TO service_role;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can read tags" ON public.tags;
CREATE POLICY "Anyone can read tags" ON public.tags
  FOR SELECT TO anon, authenticated USING (true);

-- 5. BLOGS ---------------------------------------------------
CREATE TABLE IF NOT EXISTS public.blogs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT,
  featured_image TEXT,
  gallery_images TEXT[] DEFAULT '{}'::text[],
  category TEXT NOT NULL DEFAULT 'Restaurants',
  tags TEXT[] DEFAULT '{}'::text[],
  city TEXT,
  region TEXT,
  store_name TEXT,
  address TEXT,
  phone TEXT,
  website TEXT,
  opening_hours TEXT,
  meta_title TEXT,
  meta_description TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  is_featured BOOLEAN DEFAULT false,
  view_count INTEGER DEFAULT 0,
  author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
GRANT SELECT ON public.blogs TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.blogs TO authenticated;
GRANT ALL ON public.blogs TO service_role;
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can read published blogs" ON public.blogs;
CREATE POLICY "Anyone can read published blogs" ON public.blogs
  FOR SELECT TO anon, authenticated USING (status = 'published');

DROP POLICY IF EXISTS "Authenticated users can manage their own blogs" ON public.blogs;
CREATE POLICY "Authenticated users can manage their own blogs" ON public.blogs
  FOR ALL TO authenticated
  USING (author_id = auth.uid()) WITH CHECK (author_id = auth.uid());

DROP POLICY IF EXISTS "Admins can manage all blogs" ON public.blogs;
CREATE POLICY "Admins can manage all blogs" ON public.blogs
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(),'admin'))
  WITH CHECK (public.has_role(auth.uid(),'admin'));

-- 6. BLOG_TAGS -----------------------------------------------
CREATE TABLE IF NOT EXISTS public.blog_tags (
  blog_id UUID NOT NULL REFERENCES public.blogs(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES public.tags(id) ON DELETE CASCADE,
  PRIMARY KEY (blog_id, tag_id)
);
GRANT SELECT ON public.blog_tags TO anon, authenticated;
GRANT ALL ON public.blog_tags TO service_role;
ALTER TABLE public.blog_tags ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can read blog_tags" ON public.blog_tags;
CREATE POLICY "Anyone can read blog_tags" ON public.blog_tags
  FOR SELECT TO anon, authenticated USING (true);

-- 7. MEDIA FILES ---------------------------------------------
CREATE TABLE IF NOT EXISTS public.media_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type TEXT,
  file_size INTEGER,
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
GRANT SELECT ON public.media_files TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.media_files TO authenticated;
GRANT ALL ON public.media_files TO service_role;
ALTER TABLE public.media_files ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can read media files" ON public.media_files;
CREATE POLICY "Anyone can read media files" ON public.media_files
  FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Users can manage their own media" ON public.media_files;
CREATE POLICY "Users can manage their own media" ON public.media_files
  FOR ALL TO authenticated
  USING (uploaded_by = auth.uid()) WITH CHECK (uploaded_by = auth.uid());

-- 8. TRIGGERS & FUNCTIONS ------------------------------------
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END; $$;

DROP TRIGGER IF EXISTS update_blogs_updated_at ON public.blogs;
CREATE TRIGGER update_blogs_updated_at
  BEFORE UPDATE ON public.blogs
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE OR REPLACE FUNCTION public.increment_view_count(blog_id UUID)
RETURNS VOID LANGUAGE plpgsql SET search_path TO 'public' AS $$
BEGIN
  UPDATE public.blogs SET view_count = view_count + 1 WHERE id = blog_id;
END; $$;

-- 9. SEED DATA -----------------------------------------------
INSERT INTO public.categories (name, slug, description) VALUES
('Restaurants','restaurants','Sit-down dining experiences across the Philippines'),
('Cafés','cafes','Coffee shops and cozy cafés'),
('Street Food','street-food','Popular street eats and food stalls'),
('Bakeries','bakeries','Bread, pastries, and sweet treats'),
('Bars & Pubs','bars-pubs','Nightlife and drink spots'),
('Fine Dining','fine-dining','Upscale dining experiences'),
('Food Markets','food-markets','Public markets and food halls')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.locations (name, slug, region, type) VALUES
('Manila','manila','Metro Manila','city'),
('Quezon City','quezon-city','Metro Manila','city'),
('Makati','makati','Metro Manila','city'),
('Taguig','taguig','Metro Manila','city'),
('Cebu City','cebu-city','Cebu','city'),
('Mandaue','mandaue','Cebu','city'),
('Lapu-Lapu','lapu-lapu','Cebu','city'),
('Davao City','davao-city','Davao del Sur','city'),
('Iloilo City','iloilo-city','Iloilo','city'),
('Bacolod','bacolod','Negros Occidental','city'),
('Baguio','baguio','Benguet','city'),
('Pampanga','pampanga','Central Luzon','region'),
('Batangas','batangas','Calabarzon','region'),
('Laguna','laguna','Calabarzon','region'),
('Palawan','palawan','MIMAROPA','region')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.tags (name, slug) VALUES
('Filipino Food','filipino-food'),('Coffee','coffee'),('Dessert','dessert'),
('Breakfast','breakfast'),('Lunch','lunch'),('Dinner','dinner'),
('Seafood','seafood'),('BBQ','bbq'),('Vegetarian','vegetarian'),('Vegan','vegan'),
('Local Favorite','local-favorite'),('Hidden Gem','hidden-gem'),
('Budget Friendly','budget-friendly'),('Date Spot','date-spot'),
('Family Friendly','family-friendly'),('Rooftop','rooftop'),
('Live Music','live-music'),('Pet Friendly','pet-friendly'),
('Outdoor Seating','outdoor-seating'),('WiFi','wifi')
ON CONFLICT (slug) DO NOTHING;
