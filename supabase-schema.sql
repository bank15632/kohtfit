-- KOHTFIT Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- PROFILES TABLE
-- ============================================
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  subscription_plan TEXT DEFAULT 'free' CHECK (subscription_plan IN ('free', 'basic', 'pro', 'elite')),
  language TEXT DEFAULT 'th' CHECK (language IN ('th', 'en')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- COACHES TABLE
-- ============================================
CREATE TABLE coaches (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  name TEXT NOT NULL,
  name_th TEXT NOT NULL,
  bio TEXT,
  bio_th TEXT,
  avatar_url TEXT,
  specialties TEXT[] DEFAULT '{}',
  instagram_url TEXT,
  youtube_url TEXT,
  revenue_share DECIMAL(3,2) DEFAULT 0.50, -- 50% default
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE coaches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view active coaches" ON coaches
  FOR SELECT USING (is_active = true);

-- ============================================
-- PROGRAMS TABLE
-- ============================================
CREATE TABLE programs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  coach_id UUID REFERENCES coaches(id),
  title TEXT NOT NULL,
  title_th TEXT NOT NULL,
  description TEXT,
  description_th TEXT,
  type TEXT NOT NULL CHECK (type IN ('hypertrophy', 'powerlifting', 'olympic', 'calisthenics')),
  difficulty TEXT DEFAULT 'intermediate' CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  duration_weeks INTEGER NOT NULL,
  days_per_week INTEGER NOT NULL,
  price DECIMAL(10,2) DEFAULT 0,
  is_free BOOLEAN DEFAULT false,
  image_url TEXT,
  preview_video_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE programs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view active programs" ON programs
  FOR SELECT USING (is_active = true);

-- ============================================
-- PROGRAM WEEKS TABLE
-- ============================================
CREATE TABLE program_weeks (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  program_id UUID REFERENCES programs(id) ON DELETE CASCADE,
  week_number INTEGER NOT NULL,
  title TEXT,
  title_th TEXT,
  description TEXT,
  description_th TEXT,
  UNIQUE(program_id, week_number)
);

ALTER TABLE program_weeks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view program weeks" ON program_weeks
  FOR SELECT USING (true);

-- ============================================
-- PROGRAM DAYS TABLE
-- ============================================
CREATE TABLE program_days (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  week_id UUID REFERENCES program_weeks(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  title_th TEXT NOT NULL,
  focus TEXT, -- e.g., "Push", "Pull", "Legs"
  estimated_duration INTEGER, -- in minutes
  UNIQUE(week_id, day_number)
);

ALTER TABLE program_days ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view program days" ON program_days
  FOR SELECT USING (true);

-- ============================================
-- EXERCISES TABLE
-- ============================================
CREATE TABLE exercises (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  name_th TEXT NOT NULL,
  description TEXT,
  description_th TEXT,
  muscle_groups TEXT[] DEFAULT '{}',
  equipment TEXT[],
  video_url TEXT,
  thumbnail_url TEXT,
  instructions TEXT[],
  instructions_th TEXT[],
  tips TEXT[],
  tips_th TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view exercises" ON exercises
  FOR SELECT USING (true);

-- ============================================
-- PROGRAM EXERCISES TABLE
-- ============================================
CREATE TABLE program_exercises (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  day_id UUID REFERENCES program_days(id) ON DELETE CASCADE,
  exercise_id UUID REFERENCES exercises(id),
  order_index INTEGER NOT NULL,
  sets INTEGER NOT NULL,
  reps TEXT NOT NULL, -- Can be "8-12" or "5" or "AMRAP"
  rest_seconds INTEGER DEFAULT 90,
  notes TEXT,
  notes_th TEXT
);

ALTER TABLE program_exercises ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view program exercises" ON program_exercises
  FOR SELECT USING (true);

-- ============================================
-- USER SUBSCRIPTIONS TABLE
-- ============================================
CREATE TABLE subscriptions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  plan TEXT NOT NULL CHECK (plan IN ('basic', 'pro', 'elite')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'expired', 'past_due')),
  stripe_subscription_id TEXT,
  stripe_customer_id TEXT,
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own subscriptions" ON subscriptions
  FOR SELECT USING (auth.uid() = user_id);

-- ============================================
-- USER PROGRAM ENROLLMENTS
-- ============================================
CREATE TABLE user_programs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  program_id UUID REFERENCES programs(id),
  current_week INTEGER DEFAULT 1,
  current_day INTEGER DEFAULT 1,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  UNIQUE(user_id, program_id)
);

ALTER TABLE user_programs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own enrollments" ON user_programs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own enrollments" ON user_programs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own enrollments" ON user_programs
  FOR UPDATE USING (auth.uid() = user_id);

-- ============================================
-- WORKOUT LOGS TABLE
-- ============================================
CREATE TABLE workout_logs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  program_id UUID REFERENCES programs(id),
  day_id UUID REFERENCES program_days(id),
  exercise_id UUID REFERENCES exercises(id),
  exercise_name TEXT NOT NULL, -- Denormalized for easier querying
  set_number INTEGER NOT NULL,
  reps INTEGER NOT NULL,
  weight DECIMAL(6,2), -- in kg
  rpe DECIMAL(3,1), -- Rate of Perceived Exertion 1-10
  notes TEXT,
  completed_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE workout_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own workout logs" ON workout_logs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own workout logs" ON workout_logs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Index for faster PR lookups
CREATE INDEX idx_workout_logs_exercise ON workout_logs(user_id, exercise_name, weight DESC);
CREATE INDEX idx_workout_logs_date ON workout_logs(user_id, completed_at DESC);

-- ============================================
-- NUTRITION LOGS TABLE
-- ============================================
CREATE TABLE nutrition_logs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  meal_type TEXT NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snacks')),
  food_name TEXT NOT NULL,
  food_name_th TEXT,
  calories INTEGER NOT NULL,
  protein DECIMAL(6,2) DEFAULT 0,
  carbs DECIMAL(6,2) DEFAULT 0,
  fat DECIMAL(6,2) DEFAULT 0,
  fiber DECIMAL(6,2) DEFAULT 0,
  serving_size TEXT,
  image_url TEXT,
  ai_analyzed BOOLEAN DEFAULT false,
  logged_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE nutrition_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own nutrition logs" ON nutrition_logs
  FOR ALL USING (auth.uid() = user_id);

CREATE INDEX idx_nutrition_logs_date ON nutrition_logs(user_id, logged_at DESC);

-- ============================================
-- COMMUNITY POSTS TABLE
-- ============================================
CREATE TABLE community_posts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('question', 'progress', 'discussion')),
  title TEXT NOT NULL,
  title_th TEXT,
  content TEXT NOT NULL,
  content_th TEXT,
  video_url TEXT, -- For form checks
  image_urls TEXT[] DEFAULT '{}',
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  is_pinned BOOLEAN DEFAULT false,
  is_hidden BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view visible posts" ON community_posts
  FOR SELECT USING (is_hidden = false);

CREATE POLICY "Users can insert own posts" ON community_posts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own posts" ON community_posts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE INDEX idx_community_posts_date ON community_posts(created_at DESC);

-- ============================================
-- POST COMMENTS TABLE
-- ============================================
CREATE TABLE post_comments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  post_id UUID REFERENCES community_posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES post_comments(id), -- For nested replies
  content TEXT NOT NULL,
  is_hidden BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE post_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view visible comments" ON post_comments
  FOR SELECT USING (is_hidden = false);

CREATE POLICY "Users can insert own comments" ON post_comments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ============================================
-- POST LIKES TABLE
-- ============================================
CREATE TABLE post_likes (
  post_id UUID REFERENCES community_posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (post_id, user_id)
);

ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own likes" ON post_likes
  FOR ALL USING (auth.uid() = user_id);

-- ============================================
-- ARTICLES/BLOG TABLE
-- ============================================
CREATE TABLE articles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  author_id UUID REFERENCES coaches(id),
  title TEXT NOT NULL,
  title_th TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  excerpt_th TEXT,
  content TEXT NOT NULL,
  content_th TEXT NOT NULL,
  cover_image_url TEXT,
  category TEXT NOT NULL CHECK (category IN ('nutrition', 'training', 'recovery', 'mindset', 'news')),
  tags TEXT[] DEFAULT '{}',
  is_premium BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  views_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view published articles" ON articles
  FOR SELECT USING (is_published = true);

-- ============================================
-- PRODUCTS TABLE (E-commerce)
-- ============================================
CREATE TABLE products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  name_th TEXT NOT NULL,
  description TEXT,
  description_th TEXT,
  category TEXT NOT NULL CHECK (category IN ('equipment', 'supplements', 'meal_prep', 'apparel', 'accessories')),
  price DECIMAL(10,2) NOT NULL,
  compare_at_price DECIMAL(10,2), -- Original price for showing discount
  images TEXT[] DEFAULT '{}',
  stock_quantity INTEGER DEFAULT 0,
  sku TEXT UNIQUE,
  is_active BOOLEAN DEFAULT true,
  stripe_price_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view active products" ON products
  FOR SELECT USING (is_active = true);

-- ============================================
-- ORDERS TABLE
-- ============================================
CREATE TABLE orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled')),
  subtotal DECIMAL(10,2) NOT NULL,
  shipping_cost DECIMAL(10,2) DEFAULT 0,
  total DECIMAL(10,2) NOT NULL,
  shipping_address JSONB,
  stripe_payment_intent_id TEXT,
  tracking_number TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

-- ============================================
-- ORDER ITEMS TABLE
-- ============================================
CREATE TABLE order_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own order items" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
    )
  );

-- ============================================
-- Helper Functions
-- ============================================

-- Function to get user's personal records
CREATE OR REPLACE FUNCTION get_user_prs(p_user_id UUID)
RETURNS TABLE (
  exercise_name TEXT,
  max_weight DECIMAL,
  achieved_at TIMESTAMPTZ
) AS $$
BEGIN
  RETURN QUERY
  SELECT DISTINCT ON (wl.exercise_name)
    wl.exercise_name,
    wl.weight as max_weight,
    wl.completed_at as achieved_at
  FROM workout_logs wl
  WHERE wl.user_id = p_user_id
  ORDER BY wl.exercise_name, wl.weight DESC, wl.completed_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to update post likes count
CREATE OR REPLACE FUNCTION update_post_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE community_posts SET likes_count = likes_count + 1 WHERE id = NEW.post_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE community_posts SET likes_count = likes_count - 1 WHERE id = OLD.post_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_post_like_change
  AFTER INSERT OR DELETE ON post_likes
  FOR EACH ROW EXECUTE FUNCTION update_post_likes_count();

-- ============================================
-- Insert Sample Data
-- ============================================

-- Sample coach
INSERT INTO coaches (name, name_th, bio, bio_th, specialties)
VALUES
  ('Coach Mike', 'โค้ชไมค์', 'Certified personal trainer with 10 years experience', 'เทรนเนอร์ส่วนตัวที่ได้รับการรับรองมีประสบการณ์ 10 ปี', ARRAY['hypertrophy', 'bodybuilding']),
  ('Coach Sarah', 'โค้ชซาร่า', 'IPF powerlifting competitor and coach', 'นักกีฬาและโค้ช Powerlifting IPF', ARRAY['powerlifting', 'strength']);

-- Sample exercises
INSERT INTO exercises (name, name_th, muscle_groups, equipment)
VALUES
  ('Barbell Bench Press', 'เบนช์เพรสบาร์เบล', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['barbell', 'bench']),
  ('Barbell Squat', 'สควอทบาร์เบล', ARRAY['quadriceps', 'glutes', 'hamstrings'], ARRAY['barbell', 'squat rack']),
  ('Deadlift', 'เดดลิฟท์', ARRAY['back', 'glutes', 'hamstrings'], ARRAY['barbell']),
  ('Pull-ups', 'พูลอัพ', ARRAY['back', 'biceps'], ARRAY['pull-up bar']),
  ('Overhead Press', 'โอเวอร์เฮดเพรส', ARRAY['shoulders', 'triceps'], ARRAY['barbell']);

COMMIT;
