# ORYVETH — Charitable Trust & Social Welfare Platform

**Tagline:** *Together, We Create a Better Tomorrow.*  
**Secondary Tagline:** *Empowering Lives. Inspiring Hope. Transforming Communities.*

A full-stack, editorial charitable trust website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lenis**, **Lucide React**, **Supabase**, and **Razorpay (Test Mode)**.

---

## Key Features

- **28-Section Editorial Homepage**: Hero carousel (5 banners, autoplay/pause, touch swipe, progress bars), marquee strip, welcome split-screen, dynamic impact stats ("Our journey is growing" until verified), 7 core initiatives, vision/mission/values, featured causes, cinematic video modal, 4-step process, 4 initiative spotlights, stories of hope, founder's message, volunteer quick form, events with empty-state handling, interactive masonry gallery with lightbox, operating reach map, corporate CSR, transparency center, news & 6 original 600–1,000 word articles, 10-question FAQ accordion, donation CTA, newsletter, contact preview, and 5-column footer with oversized wordmark.
- **40+ Internal Routes**: About Us, Our Story, Vision & Mission, Founder's Message, Board of Trustees, Our Values, all 7 Initiatives (`/initiatives/[slug]`), Our Impact, Stories of Hope, Causes (`/causes/[slug]`), Donate (`/donate`, `/donate/success`, `/donate/failure`), Volunteer (multi-step form), Partner With Us, Corporate CSR, Events, Photo & Video Galleries, News, Blog (`/blog/[slug]`), Annual Reports, Transparency, Contact Us, FAQ, 6 editable Legal Pages, HTML & XML Sitemaps, `robots.txt`, and 404.
- **Bilingual Support (EN / हिंदी)**: Live language toggle in header & mobile drawer.
- **Admin CMS (`/admin`)**: Role-based access control (`super_admin`, `content_manager`, `finance_manager`, `volunteer_coordinator`), homepage section ordering, and management modules backed by Supabase RLS.
- **Compliance & Integrity**: No fabricated contact details, founder names, registration numbers, tax exemption claims, or fake impact numbers. Payments default to Test Mode.

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your Supabase and Razorpay Test credentials:
   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Supabase Database & Admin Setup

1. Create a new project in [Supabase](https://supabase.com).
2. Open the **SQL Editor** and run the migration files in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_and_storage.sql`
   - `supabase/migrations/003_seed_data.sql`
3. Create your first Super Admin user in **Authentication → Users**, then insert a matching row in `public.profiles` linked to the `super_admin` role in `public.admin_roles`:
   ```sql
   INSERT INTO public.profiles (id, email, full_name, role_id, is_active)
   SELECT
     '<AUTH_USER_UUID>',
     'admin@your-domain.org',
     'Trust Administrator',
     id,
     TRUE
   FROM public.admin_roles
   WHERE name = 'super_admin';
   ```
4. Sign in at `/admin` using your Supabase Auth credentials.

---

## Deployment (Vercel)

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel**.
3. Add all environment variables from `.env.example` in Vercel Project Settings.
4. Keep `NEXT_PUBLIC_PAYMENT_MODE=test` until trust KYC, banking, and payment gateway approvals are verified.
5. Deploy.
