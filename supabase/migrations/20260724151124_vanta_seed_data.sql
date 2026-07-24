/*
# VANTA Seed Data — categories + products + sample reviews

1. Purpose
- Populate the storefront with 5 collections and ~12 premium t-shirt products using
  high-quality stock imagery from Pexels. Adds a few approved sample reviews so the
  testimonials section and product ratings render immediately.

2. Data
- 5 categories: oversized, graphic-tees, minimalist, trending, new-arrivals.
- 12 products spread across categories with realistic pricing, sizes, and best-seller flags.
- 4 approved sample reviews.

3. Notes
- Idempotent-ish: uses ON CONFLICT to avoid duplicate slugs. Safe to re-run.
*/

-- Categories
INSERT INTO categories (name, slug, description, image_url, display_order) VALUES
('Oversized Printed T-Shirts', 'oversized', 'Relaxed, dropped-shoulder fits with bold prints.', 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=1200', 1),
('Graphic Tees', 'graphic-tees', 'Statement graphics for the fearless.', 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=1200', 2),
('Minimalist Designs', 'minimalist', 'Clean lines, subtle detail, maximum impact.', 'https://images.pexels.com/photos/8217395/pexels-photo-8217395.jpeg?auto=compress&cs=tinysrgb&w=1200', 3),
('Trending Mens Wear', 'trending', 'What everyone is wearing right now.', 'https://images.pexels.com/photos/1342609/pexels-photo-1342609.jpeg?auto=compress&cs=tinysrgb&w=1200', 4),
('New Arrivals', 'new-arrivals', 'Fresh drops, limited runs.', 'https://images.pexels.com/photos/2897531/pexels-photo-2897531.jpeg?auto=compress&cs=tinysrgb&w=1200', 5)
ON CONFLICT (slug) DO NOTHING;

-- Products (using category slugs via subqueries)
INSERT INTO products (name, slug, description, price, compare_at_price, image_url, gallery, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Phantom Oversized Tee', 'phantom-oversized',
  'Heavyweight 240 GSM cotton with an oversized drop-shoulder cut and a tonal phantom print across the back.',
  1299, 1799,
  'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=900','https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600'],
  ARRAY['S','M','L','XL','XXL'], ARRAY['Black','White'], 120,
  (SELECT id FROM categories WHERE slug='oversized'), true, 4.8
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, compare_at_price, image_url, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Eclipse Graphic Tee', 'eclipse-graphic',
  'Front-print eclipse graphic on premium bio-washed cotton. Regular fit with a soft hand feel.',
  999, 1499,
  'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['S','M','L','XL'], ARRAY['Black','Grey'], 85,
  (SELECT id FROM categories WHERE slug='graphic-tees'), true, 4.7
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, compare_at_price, image_url, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Mono Minimalist Tee', 'mono-minimalist',
  'A clean, logo-only chest print on a tailored minimalist silhouette. Engineered for understated confidence.',
  899, 1199,
  'https://images.pexels.com/photos/8217395/pexels-photo-8217395.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['S','M','L','XL','XXL'], ARRAY['White','Black'], 200,
  (SELECT id FROM categories WHERE slug='minimalist'), true, 4.9
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, compare_at_price, image_url, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Nova Trending Tee', 'nova-trending',
  'The season''s most-wanted silhouette with a trending abstract chest print.',
  1099, 1599,
  'https://images.pexels.com/photos/1342609/pexels-photo-1342609.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['M','L','XL'], ARRAY['Black','Olive'], 60,
  (SELECT id FROM categories WHERE slug='trending'), true, 4.6
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, compare_at_price, image_url, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Aurora New Arrival', 'aurora-new',
  'Fresh drop. Lightweight 180 GSM cotton with a luminous aurora gradient print.',
  1199, 1699,
  'https://images.pexels.com/photos/2897531/pexels-photo-2897531.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['S','M','L','XL'], ARRAY['Black'], 40,
  (SELECT id FROM categories WHERE slug='new-arrivals'), false, 4.5
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, compare_at_price, image_url, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Shadow Oversized Tee', 'shadow-oversized',
  'Boxy oversized fit with a tonal shadow print. 240 GSM heavyweight cotton.',
  1299, 1799,
  'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['S','M','L','XL','XXL'], ARRAY['Black','Charcoal'], 90,
  (SELECT id FROM categories WHERE slug='oversized'), false, 4.7
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, compare_at_price, image_url, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Voltage Graphic Tee', 'voltage-graphic',
  'Electric voltage graphic on premium bio-washed cotton. Regular fit.',
  999, 1399,
  'https://images.pexels.com/photos/5384423/pexels-photo-5384423.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['S','M','L','XL'], ARRAY['Black','White'], 75,
  (SELECT id FROM categories WHERE slug='graphic-tees'), false, 4.4
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, compare_at_price, image_url, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Pure Minimalist Tee', 'pure-minimalist',
  'Zero print, pure form. The ultimate blank, perfected. Tailored minimalist fit.',
  799, 999,
  'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['S','M','L','XL','XXL'], ARRAY['White','Black','Grey'], 300,
  (SELECT id FROM categories WHERE slug='minimalist'), false, 4.8
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, compare_at_price, image_url, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Drift Trending Tee', 'drift-trending',
  'Trending drift-wave back print on a regular-fit cotton tee.',
  1099, 1499,
  'https://images.pexels.com/photos/769749/pexels-photo-769749.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['M','L','XL'], ARRAY['Black','Navy'], 55,
  (SELECT id FROM categories WHERE slug='trending'), false, 4.5
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, compare_at_price, image_url, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Pulse New Arrival', 'pulse-new',
  'New arrival. Pulse-line chest print on 180 GSM cotton.',
  1199, 1599,
  'https://images.pexels.com/photos/2065200/pexels-photo-2065200.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['S','M','L','XL'], ARRAY['Black','White'], 35,
  (SELECT id FROM categories WHERE slug='new-arrivals'), false, 4.6
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, compare_at_price, image_url, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Onyx Oversized Tee', 'onyx-oversized',
  'Matte onyx oversized tee with a subtle gloss-print VANTA mark. 240 GSM.',
  1299, 1799,
  'https://images.pexels.com/photos/3622614/pexels-photo-3622614.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['M','L','XL','XXL'], ARRAY['Black'], 70,
  (SELECT id FROM categories WHERE slug='oversized'), false, 4.7
ON CONFLICT (slug) DO NOTHING;

INSERT INTO products (name, slug, description, price, compare_at_price, image_url, sizes, colors, stock, category_id, is_best_seller, rating)
SELECT 'VANTA Code Graphic Tee', 'code-graphic',
  'Glitch-code graphic on bio-washed cotton. Regular fit with a soft hand feel.',
  999, 1299,
  'https://images.pexels.com/photos/1232459/pexels-photo-1232459.jpeg?auto=compress&cs=tinysrgb&w=900',
  ARRAY['S','M','L','XL'], ARRAY['Black','Grey'], 80,
  (SELECT id FROM categories WHERE slug='graphic-tees'), false, 4.5
ON CONFLICT (slug) DO NOTHING;

-- Sample approved reviews
INSERT INTO reviews (product_id, name, rating, title, body, approved)
SELECT id, 'Arjun M.', 5, 'Insane quality', 'The fabric weight is unreal for the price. Fit is exactly as described. This is my third VANTA tee.', true FROM products WHERE slug='phantom-oversized'
ON CONFLICT DO NOTHING;
INSERT INTO reviews (product_id, name, rating, title, body, approved)
SELECT id, 'Rahul S.', 5, 'My new go-to', 'Minimalist design done right. Pairs with everything. Shipping was fast too.', true FROM products WHERE slug='mono-minimalist'
ON CONFLICT DO NOTHING;
INSERT INTO reviews (product_id, name, rating, title, body, approved)
SELECT id, 'Karan D.', 4, 'Great print', 'The graphic pops in person. Runs slightly large so size down if you want a regular fit.', true FROM products WHERE slug='eclipse-graphic'
ON CONFLICT DO NOTHING;
INSERT INTO reviews (product_id, name, rating, title, body, approved)
SELECT id, 'Vikram R.', 5, 'Premium feel', 'Feels like a much more expensive brand. COD option made it easy to trust the first order.', true FROM products WHERE slug='nova-trending'
ON CONFLICT DO NOTHING;