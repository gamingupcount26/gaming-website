-- ============================================================
-- ASHIA BLOG PLATFORM - COMPLETE SCHEMA
-- Paste this into your Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- ============================================================
-- 1. CATEGORIES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON public.categories TO anon;
GRANT SELECT ON public.categories TO authenticated;
GRANT ALL ON public.categories TO service_role;

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read categories"
ON public.categories FOR SELECT
TO anon, authenticated
USING (true);

-- ============================================================
-- 2. LOCATIONS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.locations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    region TEXT,
    type TEXT DEFAULT 'city',
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON public.locations TO anon;
GRANT SELECT ON public.locations TO authenticated;
GRANT ALL ON public.locations TO service_role;

ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read locations"
ON public.locations FOR SELECT
TO anon, authenticated
USING (true);

-- ============================================================
-- 3. TAGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON public.tags TO anon;
GRANT SELECT ON public.tags TO authenticated;
GRANT ALL ON public.tags TO service_role;

ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read tags"
ON public.tags FOR SELECT
TO anon, authenticated
USING (true);

-- ============================================================
-- 4. BLOGS TABLE
-- ============================================================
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
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON public.blogs TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.blogs TO authenticated;
GRANT ALL ON public.blogs TO service_role;

ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published blogs"
ON public.blogs FOR SELECT
TO anon, authenticated
USING (status = 'published');

CREATE POLICY "Authenticated users can manage their own blogs"
ON public.blogs FOR ALL
TO authenticated
USING (author_id = auth.uid())
WITH CHECK (author_id = auth.uid());

-- ============================================================
-- 5. BLOG_TAGS JOIN TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.blog_tags (
    blog_id UUID NOT NULL REFERENCES public.blogs(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES public.tags(id) ON DELETE CASCADE,
    PRIMARY KEY (blog_id, tag_id)
);

GRANT SELECT ON public.blog_tags TO anon;
GRANT SELECT ON public.blog_tags TO authenticated;
GRANT ALL ON public.blog_tags TO service_role;

ALTER TABLE public.blog_tags ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read blog_tags"
ON public.blog_tags FOR SELECT
TO anon, authenticated
USING (true);

-- ============================================================
-- 6. MEDIA FILES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS public.media_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_url TEXT NOT NULL,
    file_type TEXT,
    file_size INTEGER,
    uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

GRANT SELECT ON public.media_files TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.media_files TO authenticated;
GRANT ALL ON public.media_files TO service_role;

ALTER TABLE public.media_files ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read media files"
ON public.media_files FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Users can manage their own media"
ON public.media_files FOR ALL
TO authenticated
USING (uploaded_by = auth.uid())
WITH CHECK (uploaded_by = auth.uid());

-- ============================================================
-- 7. AUTO-UPDATE TRIGGER FOR updated_at
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

DROP TRIGGER IF EXISTS update_blogs_updated_at ON public.blogs;
CREATE TRIGGER update_blogs_updated_at
    BEFORE UPDATE ON public.blogs
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================
-- 8. INCREMENT VIEW COUNT FUNCTION
-- ============================================================
CREATE OR REPLACE FUNCTION public.increment_view_count(blog_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SET search_path TO 'public'
AS $$
BEGIN
    UPDATE public.blogs
    SET view_count = view_count + 1
    WHERE id = blog_id;
END;
$$;

-- ============================================================
-- 9. SEED DATA - CATEGORIES
-- ============================================================
INSERT INTO public.categories (name, slug, description) VALUES
('Restaurants', 'restaurants', 'Sit-down dining experiences across the Philippines'),
('Cafés', 'cafes', 'Coffee shops and cozy cafés'),
('Street Food', 'street-food', 'Popular street eats and food stalls'),
('Bakeries', 'bakeries', 'Bread, pastries, and sweet treats'),
('Bars & Pubs', 'bars-pubs', 'Nightlife and drink spots'),
('Fine Dining', 'fine-dining', 'Upscale dining experiences'),
('Food Markets', 'food-markets', 'Public markets and food halls')
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- 10. SEED DATA - LOCATIONS
-- ============================================================
INSERT INTO public.locations (name, slug, region, type) VALUES
('Manila', 'manila', 'Metro Manila', 'city'),
('Quezon City', 'quezon-city', 'Metro Manila', 'city'),
('Makati', 'makati', 'Metro Manila', 'city'),
('Taguig', 'taguig', 'Metro Manila', 'city'),
('Cebu City', 'cebu-city', 'Cebu', 'city'),
('Mandaue', 'mandaue', 'Cebu', 'city'),
('Lapu-Lapu', 'lapu-lapu', 'Cebu', 'city'),
('Davao City', 'davao-city', 'Davao del Sur', 'city'),
('Iloilo City', 'iloilo-city', 'Iloilo', 'city'),
('Bacolod', 'bacolod', 'Negros Occidental', 'city'),
('Baguio', 'baguio', 'Benguet', 'city'),
('Pampanga', 'pampanga', 'Central Luzon', 'region'),
('Batangas', 'batangas', 'Calabarzon', 'region'),
('Laguna', 'laguna', 'Calabarzon', 'region'),
('Palawan', 'palawan', 'MIMAROPA', 'region')
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- 11. SEED DATA - TAGS
-- ============================================================
INSERT INTO public.tags (name, slug) VALUES
('Filipino Food', 'filipino-food'),
('Coffee', 'coffee'),
('Dessert', 'dessert'),
('Breakfast', 'breakfast'),
('Lunch', 'lunch'),
('Dinner', 'dinner'),
('Seafood', 'seafood'),
('BBQ', 'bbq'),
('Vegetarian', 'vegetarian'),
('Vegan', 'vegan'),
('Local Favorite', 'local-favorite'),
('Hidden Gem', 'hidden-gem'),
('Budget Friendly', 'budget-friendly'),
('Date Spot', 'date-spot'),
('Family Friendly', 'family-friendly'),
('Rooftop', 'rooftop'),
('Live Music', 'live-music'),
('Pet Friendly', 'pet-friendly'),
('Outdoor Seating', 'outdoor-seating'),
('WiFi', 'wifi')
ON CONFLICT (slug) DO NOTHING;
