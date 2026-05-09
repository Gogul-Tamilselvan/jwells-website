# Luxury Jewellery Landing Page — Plan

A single-page editorial landing experience inspired by premium Indian jewellery houses. Cinematic, royal, wedding-focused, and trustworthy — without copying Tanishq.

## Design Direction

**Aesthetic:** Modern Indian luxury × fashion editorial. Soft cinematic lighting, generous negative space, gold shimmer accents, and emotional bridal storytelling.

**Color tokens (oklch, added to `src/styles.css`):**
- `--background`: ivory white
- `--foreground`: rich black / warm charcoal
- `--primary`: champagne gold
- `--accent`: rose gold
- `--secondary`: soft beige / cream
- `--maroon`: deep maroon (festive accent)
- `--gold-glow`: metallic gold for shimmer/borders
- Gradients: `--gradient-gold`, `--gradient-ivory`, `--gradient-festive`
- Shadows: `--shadow-luxury`, `--shadow-gold-glow`

**Typography:**
- Display (headings): **Cormorant Garamond** — thin, editorial serif
- Body: **Inter** — refined sans-serif
- Loaded via `@remotion/google-fonts`-style `<link>` in `__root.tsx` head

**Motion:** Fade-up on scroll, soft parallax on hero, gold shimmer sweep on hover, image zoom in cards, subtle floating particles in hero.

## Page Structure (single route: `src/routes/index.tsx`)

1. **Navbar** — transparent over hero, centered serif logo, side icons (search, wishlist, bag), elegant underline hover
2. **Hero** — split editorial layout: large bridal model image + oversized serif headline "Crafted Elegance for Every Celebration", floating gold particles, two pill CTAs
3. **Featured Categories** — 8 image cards (Necklaces, Earrings, Rings, Bangles, Bridal, Diamond, Temple, Daily Wear) with gold gradient overlay + zoom hover
4. **New Arrivals** — 4-column premium product grid with wishlist heart, hover quick view, gold-glow border on hover
5. **Bridal Collection** — full-bleed editorial banner, asymmetric text overlay, "Explore Bridal" CTA
6. **Best Sellers** — horizontal scroll slider of floating white product cards
7. **Why Choose Us** — 6 minimal icon features with thin gold separators
8. **Brand Story / Video** — full-width cinematic still with play button, warm gold ambient gradient, emotional copy
9. **Testimonials** — 3 luxury white cards with portraits, star ratings, gold accents
10. **Festive Collection** — rich maroon/gold promotional banner with festive imagery
11. **Instagram Gallery** — masonry grid of 6–8 lifestyle/bridal shots with soft hover
12. **Newsletter** — centered, minimal, gold glow background, "Be the First to Discover New Collections"
13. **Footer** — cream/soft-gold tone, brand block + Collections / Support / Policies / Social columns

## Components (`src/components/landing/`)
`Navbar`, `Hero`, `Categories`, `NewArrivals`, `BridalBanner`, `BestSellers`, `WhyChooseUs`, `BrandStory`, `Testimonials`, `FestiveBanner`, `InstagramGrid`, `Newsletter`, `Footer`, plus `ProductCard` and `SectionHeading` primitives.

## Imagery
Generate ~12–14 premium images via `imagegen` (standard quality) into `src/assets/`:
- Hero bridal model with gold jewellery (portrait)
- 8 category tiles (necklace, earrings, ring, bangle, bridal set, diamond, temple, daily wear)
- 4 product shots for New Arrivals + Best Sellers
- Bridal editorial banner (wide cinematic)
- Festive banner (warm maroon/gold)
- Brand story still (atelier / craftsman hands)
- 6 lifestyle/Instagram shots

All photo-real, warm cinematic lighting, ivory backgrounds, no text in images.

## SEO (head in route)
- Title: "Aurelia — Modern Indian Luxury Jewellery" (<60 chars)
- Meta description, og:title/description/image (hero image), twitter card
- Single H1 in hero, semantic `<section>` per block, alt text on all images

## Technical Notes
- TanStack Start, single route `/`
- Tailwind v4 tokens in `src/styles.css` (oklch only)
- Animations via Tailwind utilities + small keyframes (`fade-up`, `shimmer`, `float`) defined in `styles.css`
- Lucide icons for nav/features
- Fully responsive; sticky bottom mobile nav (Home / Categories / Wishlist / Bag)
- No backend/auth — pure presentation landing page

## Out of Scope
Cart logic, auth, checkout, real product data, CMS — this is a marketing landing page only.