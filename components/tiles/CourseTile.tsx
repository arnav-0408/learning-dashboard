import { BentoCard } from "@/components/ui/BentoCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import type { Course } from "@/types";

// One accent colour per card in rotation
const ACCENTS = [
  { color: "#00d4ff", glow: "rgba(0,212,255,0.08)",   bg: "rgba(0,212,255,0.10)" },
  { color: "#8b5cf6", glow: "rgba(139,92,246,0.08)",  bg: "rgba(139,92,246,0.10)" },
  { color: "#10b981", glow: "rgba(16,185,129,0.08)",  bg: "rgba(16,185,129,0.10)" },
  { color: "#f59e0b", glow: "rgba(245,158,11,0.08)",  bg: "rgba(245,158,11,0.10)" },
];

interface CourseTileProps {
  course: Course;
  index:  number;
}

export function CourseTile({ course, index }: CourseTileProps) {
  const accent = ACCENTS[index % ACCENTS.length];

  return (
    // col-span puts each card in the grid correctly
    <div className="col-span-12 md:col-span-6 lg:col-span-4">
      <BentoCard
        animationIndex={index + 3} // offset so courses stagger after the static tiles
        glowColor={accent.glow}
        className="h-full"
      >
        {/* Subtle gradient mesh unique to each card */}
        <div
          aria-hidden
          className="absolute inset-0 z-0"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 0% 100%, ${accent.glow} 0%, transparent 70%)`,
          }}
        />

        <div className="relative z-10 p-5 flex flex-col gap-4 h-full">
          {/* Icon + title */}
          <div className="flex items-start gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: accent.bg }}
            >
              <DynamicIcon
                name={course.icon_name}
                size={18}
                className="opacity-90"
                style={{ color: accent.color }}
              />
            </div>
            <h3
              className="text-sm font-semibold text-slate-200 leading-snug pt-0.5"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              {course.title}
            </h3>
          </div>

          {/* Progress */}
          <div className="mt-auto flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="font-mono text-[11px] text-slate-500">Progress</span>
              <span
                className="font-mono text-xs font-medium"
                style={{ color: accent.color }}
              >
                {course.progress}%
              </span>
            </div>
            <ProgressBar value={course.progress} color={accent.color} />
          </div>
        </div>
      </BentoCard>
    </div>
  );
}
