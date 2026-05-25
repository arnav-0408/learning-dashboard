// These render on the server as the Suspense fallback — no "use client" needed.
export function CourseSkeletons() {
  // Render 3 placeholder tiles matching CourseTile's col-span
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="col-span-12 md:col-span-6 lg:col-span-4 h-48 skeleton"
          aria-busy="true"
          aria-label="Loading course"
        />
      ))}
    </>
  );
}
