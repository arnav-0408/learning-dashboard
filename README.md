# LearnOS — Student Dashboard

A Next.js 14 App Router dashboard built for the Frontend Intern Challenge.

## Stack

- **Next.js 14** (App Router)
- **Supabase** via `@supabase/supabase-js`
- **Tailwind CSS** for styling
- **Framer Motion** for all animations
- **Lucide React** for icons
- **TypeScript** throughout

## Architecture

### Server / Client split

Data fetching happens exclusively in Server Components (`app/dashboard/page.tsx`).  
The `getCourses()` function in `lib/supabase.ts` runs only on the server — the Supabase client is never instantiated in the browser.

Client Components (`"use client"`) are used only where interactivity is needed:
- `Sidebar.tsx` — collapse state
- `MobileNav.tsx` — active tab state
- `BentoCard.tsx` — Framer Motion hover animations
- `ProgressBar.tsx` — animated width on mount

### Streaming with Suspense

The `<CourseList />` async component is wrapped in `<Suspense>` so the static tiles (Hero, Stats, Activity) render immediately while Supabase data streams in. `CourseSkeletons` shows shimmer placeholders during the fetch.

### Zero layout shifts

All Framer Motion animations use only `opacity`, `scale`, and `y` (transform). No `width`, `height`, `margin`, or `padding` are animated — so there are zero layout shifts during entrance or hover.

### Hydration safety

No `Date.now()`, `Math.random()`, or locale-dependent values are used in render. All dynamic-looking data (streak days, activity graph) is static arrays so server and client HTML match exactly.

## Supabase setup

```sql
CREATE TABLE courses (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title      TEXT NOT NULL,
  progress   INTEGER NOT NULL DEFAULT 0,
  icon_name  TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'Atom'),
  ('System Design Fundamentals', 42, 'Network'),
  ('TypeScript Deep Dive', 90, 'Code2'),
  ('Database Engineering', 28, 'Database');

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read" ON courses FOR SELECT USING (true);
```

## Running locally

```bash
cp .env.example .env.local
# fill in your Supabase URL and anon key

npm install
npm run dev
```

Open http://localhost:3000 — it redirects to `/dashboard`.

## Deployment

Push to GitHub, import in Vercel, add the two env vars in Vercel's project settings.
