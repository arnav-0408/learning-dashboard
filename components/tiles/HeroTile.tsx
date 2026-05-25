import { Flame, Calendar } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";

const STREAK_DAYS = ["M", "T", "W", "T", "F", "S", "S"];
// Static values — no Date.now() or Math.random() to avoid hydration mismatch
const COMPLETED = [true, true, true, true, false, false, false];

interface HeroTileProps {
  animationIndex: number;
}

export function HeroTile({ animationIndex }: HeroTileProps) {
  return (
    <BentoCard
      animationIndex={animationIndex}
      glowColor="rgba(0,212,255,0.08)"
      className="min-h-52"
    >
      {/* Background gradient mesh */}
      <div
        aria-hidden
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 10% 50%, rgba(0,212,255,0.07) 0%, transparent 60%)," +
            "radial-gradient(ellipse 50% 60% at 90% 10%, rgba(139,92,246,0.07) 0%, transparent 55%)",
        }}
      />

      <div className="relative z-10 flex flex-col justify-between h-full p-6 gap-6">
        {/* Greeting */}
        <div>
          <p className="font-mono text-[11px] tracking-widest uppercase text-slate-500 mb-2">
            Welcome back
          </p>
          <h2
            className="text-3xl font-bold text-slate-100 leading-tight"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Alex Johnson
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Ready to keep the momentum going?
          </p>
        </div>

        {/* Streak indicator */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-c-amber">
            <Flame size={16} strokeWidth={2} />
            <span className="font-mono text-sm font-medium text-slate-200">
              4-day streak
            </span>
          </div>

          <div className="flex items-center gap-1" aria-label="This week's activity">
            {STREAK_DAYS.map((day, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className={
                    "w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-mono font-medium transition-colors " +
                    (COMPLETED[i]
                      ? "bg-c-cyan/15 text-c-cyan border border-c-cyan/30"
                      : "bg-bg-raised text-slate-600 border border-bd-subtle")
                  }
                >
                  {day}
                </div>
              </div>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-1.5 text-slate-500">
            <Calendar size={13} />
            <span className="font-mono text-[11px]">This week</span>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
