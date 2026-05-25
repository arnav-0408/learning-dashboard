import { Suspense } from "react";
import { getCourses } from "@/lib/supabase";
import { HeroTile } from "@/components/tiles/HeroTile";
import { ActivityTile } from "@/components/tiles/ActivityTile";
import { StatsTile } from "@/components/tiles/StatsTile";
import { CourseTile } from "@/components/tiles/CourseTile";
import { CourseSkeletons } from "@/components/ui/Skeletons";
import { BentoGrid } from "@/components/layout/BentoGrid";

// This inner component is async so Suspense can stream it independently.
async function CourseList() {
  const courses = await getCourses();

  if (courses.length === 0) {
    return (
      <article className="col-span-full rounded-2xl border border-bd-subtle bg-bg-card p-10 text-center">
        <p className="font-mono text-sm text-slate-500">
          No courses found — seed your Supabase table.
        </p>
      </article>
    );
  }

  return (
    <>
      {courses.map((course, i) => (
        <CourseTile key={course.id} course={course} index={i} />
      ))}
    </>
  );
}

// The page itself is a Server Component — no "use client" needed.
export default function DashboardPage() {
  return (
    <section className="px-4 py-6 md:px-6 lg:px-8 max-w-screen-xl mx-auto">

      {/* Top bar */}
      <header className="flex items-center justify-between mb-6">
        <div>
          <p className="font-mono text-[11px] tracking-widest uppercase text-slate-500 mb-1">
            LearnOS / Overview
          </p>
          <h1
            className="text-2xl font-bold text-slate-100"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-c-emerald animate-breathe" />
          <span className="font-mono text-[11px] text-slate-500">live</span>
        </div>
      </header>

      {/* Bento grid */}
      <BentoGrid>
        {/* Hero — spans 8 of 12 cols on desktop */}
        <div className="col-span-12 lg:col-span-8">
          <HeroTile animationIndex={0} />
        </div>

        {/* Stats — remaining 4 cols */}
        <div className="col-span-12 md:col-span-6 lg:col-span-4">
          <StatsTile animationIndex={1} />
        </div>

        {/* Activity chart */}
        <div className="col-span-12 md:col-span-6 lg:col-span-5">
          <ActivityTile animationIndex={2} />
        </div>

        {/* Courses — streamed from Supabase */}
        <Suspense fallback={<CourseSkeletons />}>
          <CourseList />
        </Suspense>
      </BentoGrid>
    </section>
  );
}
