"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutDashboard, BookOpen, BarChart2, Trophy, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "dashboard", label: "Home",     Icon: LayoutDashboard },
  { id: "courses",   label: "Courses",  Icon: BookOpen        },
  { id: "progress",  label: "Progress", Icon: BarChart2       },
  { id: "awards",    label: "Awards",   Icon: Trophy          },
  { id: "settings",  label: "Settings", Icon: Settings        },
] as const;

export function MobileNav() {
  const [activeId, setActiveId] = useState("dashboard");

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-50
                 flex md:hidden items-center
                 bg-bg-card/95 backdrop-blur border-t border-bd-subtle
                 px-2 pb-safe"
    >
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = id === activeId;
        return (
          <button
            key={id}
            onClick={() => setActiveId(id)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative flex-1 flex flex-col items-center gap-1 py-3 transition-colors",
              isActive ? "text-c-cyan" : "text-slate-500"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="mobile-indicator"
                className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-c-cyan"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <Icon size={18} strokeWidth={isActive ? 2 : 1.5} />
            <span className="text-[10px] font-medium">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
