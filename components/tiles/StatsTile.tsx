import { Clock, Target, Award, TrendingUp } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";

const STATS = [
  { label: "Hours this week", value: "12.4",  Icon: Clock,      color: "#00d4ff" },
  { label: "Lessons done",    value: "38",    Icon: Target,     color: "#8b5cf6" },
  { label: "Certificates",    value: "3",     Icon: Award,      color: "#f59e0b" },
  { label: "Rank",            value: "#12",   Icon: TrendingUp, color: "#10b981" },
] as const;

interface StatsTileProps {
  animationIndex: number;
}

export function StatsTile({ animationIndex }: StatsTileProps) {
  return (
    <BentoCard
      animationIndex={animationIndex}
      glowColor="rgba(139,92,246,0.08)"
      className="h-full"
    >
      <div className="p-5 grid grid-cols-2 gap-3 h-full">
        {STATS.map(({ label, value, Icon, color }) => (
          <div
            key={label}
            className="flex flex-col gap-2 rounded-xl bg-bg-raised border border-bd-subtle p-3"
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: `${color}18` }}
            >
              <Icon size={14} style={{ color }} strokeWidth={1.8} />
            </div>
            <div>
              <p
                className="text-xl font-bold text-slate-100"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {value}
              </p>
              <p className="text-[11px] text-slate-500 leading-tight">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
