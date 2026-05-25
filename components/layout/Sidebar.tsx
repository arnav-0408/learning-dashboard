"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Trophy,
  Settings,
  ChevronLeft,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "dashboard",    label: "Dashboard",    Icon: LayoutDashboard },
  { id: "courses",      label: "Courses",      Icon: BookOpen        },
  { id: "progress",     label: "Progress",     Icon: BarChart2       },
  { id: "achievements", label: "Achievements", Icon: Trophy          },
  { id: "settings",     label: "Settings",     Icon: Settings        },
] as const;

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId]   = useState<string>("dashboard");

  return (
    <motion.nav
      animate={{ width: collapsed ? 64 : 216 }}
      transition={{ type: "spring", stiffness: 280, damping: 28 }}
      className="hidden md:flex flex-col h-full shrink-0 overflow-hidden
                 border-r border-bd-subtle bg-bg-card"
      aria-label="Primary navigation"
    >
      {/* ── Logo ───────────────────────────────────── */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-bd-subtle">
        <div className="shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-c-cyan to-c-violet
                        flex items-center justify-center">
          <Zap size={14} className="text-white" strokeWidth={2.5} />
        </div>

        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.span
              key="wordmark"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{   opacity: 0, x: -6 }}
              transition={{ duration: 0.15 }}
              className="text-slate-100 font-bold text-[15px] whitespace-nowrap select-none"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              LearnOS
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* ── Nav items ──────────────────────────────── */}
      <ul role="list" className="flex-1 flex flex-col gap-1 p-2 pt-3">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = id === activeId;
          return (
            <li key={id}>
              <button
                onClick={() => setActiveId(id)}
                className={cn(
                  "relative w-full flex items-center gap-3 px-3 py-[10px] rounded-xl",
                  "text-sm font-medium transition-colors duration-150",
                  isActive
                    ? "text-slate-100"
                    : "text-slate-500 hover:text-slate-300 hover:bg-bg-hover"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {/* Animated background pill — shares layoutId so it slides between items */}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-pill"
                    className="absolute inset-0 rounded-xl bg-bg-raised border border-bd-subtle"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}

                <Icon size={16} className="relative z-10 shrink-0" />

                <AnimatePresence initial={false}>
                  {!collapsed && (
                    <motion.span
                      key="label"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{   opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="relative z-10 whitespace-nowrap"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </li>
          );
        })}
      </ul>

      {/* ── Collapse toggle ─────────────────────────── */}
      <div className="p-2 border-t border-bd-subtle">
        <button
          onClick={() => setCollapsed(c => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="w-full flex items-center justify-center p-2 rounded-xl
                     text-slate-500 hover:text-slate-300 hover:bg-bg-hover transition-colors"
        >
          <motion.span
            animate={{ rotate: collapsed ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex"
          >
            <ChevronLeft size={15} />
          </motion.span>
        </button>
      </div>
    </motion.nav>
  );
}
