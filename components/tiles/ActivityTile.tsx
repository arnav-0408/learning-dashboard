import { BentoCard } from "@/components/ui/BentoCard";
import { Activity } from "lucide-react";

// 10 weeks × 7 days = 70 cells, all static (no Math.random)
const ACTIVITY_DATA: number[] = [
  0,1,2,3,1,0,0,
  1,2,3,4,2,1,0,
  0,2,4,3,3,2,1,
  1,1,2,2,4,3,0,
  0,3,4,4,3,1,0,
  1,2,3,2,1,2,1,
  2,4,3,3,2,0,0,
  0,1,2,4,3,2,1,
  1,2,3,3,4,2,0,
  0,1,2,1,3,4,2,
];

function intensityClass(v: number): string {
  if (v === 0) return "bg-bg-raised";
  if (v === 1) return "bg-c-emerald/20";
  if (v === 2) return "bg-c-emerald/40";
  if (v === 3) return "bg-c-emerald/65";
  return "bg-c-emerald";
}

interface ActivityTileProps {
  animationIndex: number;
}

export function ActivityTile({ animationIndex }: ActivityTileProps) {
  return (
    <BentoCard
      animationIndex={animationIndex}
      glowColor="rgba(16,185,129,0.08)"
    >
      <div className="p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-c-emerald" strokeWidth={2} />
            <span
              className="text-sm font-semibold text-slate-200"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Activity
            </span>
          </div>
          <span className="font-mono text-[11px] text-slate-500">Last 10 weeks</span>
        </div>

        {/* Grid: 10 cols (weeks) × 7 rows (days) */}
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: "repeat(10, 1fr)" }}
          aria-label="Activity contribution graph"
        >
          {Array.from({ length: 10 }, (_, week) =>
            Array.from({ length: 7 }, (_, day) => {
              const idx = week * 7 + day;
              const val = ACTIVITY_DATA[idx] ?? 0;
              return (
                <div
                  key={`${week}-${day}`}
                  className={`h-4 rounded-sm ${intensityClass(val)} border border-bg-card`}
                  aria-label={`${val} lessons`}
                />
              );
            })
          )}
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
          <span>Less</span>
          {[0,1,2,3,4].map(v => (
            <div key={v} className={`w-3 h-3 rounded-sm ${intensityClass(v)}`} />
          ))}
          <span>More</span>
        </div>
      </div>
    </BentoCard>
  );
}
