// Pure layout wrapper — no animation logic here.
export function BentoGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-12 gap-4 auto-rows-auto">
      {children}
    </div>
  );
}
