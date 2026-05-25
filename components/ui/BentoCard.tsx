"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  animationIndex?: number;
  glowColor?: string; // tailwind color value e.g. "rgba(0,212,255,0.08)"
}

// Stagger entrance + hover spring — used by every tile
export function BentoCard({
  children,
  className,
  animationIndex = 0,
  glowColor = "rgba(0,212,255,0.06)",
}: BentoCardProps) {
  return (
    <motion.article
      // ── Staggered entrance ───────────────────────
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: animationIndex * 0.07,
        duration: 0.45,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      // ── Hover spring — only transform, no layout change ──
      whileHover={{ scale: 1.015 }}
      className={cn(
        "relative overflow-hidden rounded-2xl",
        "border border-bd-subtle bg-bg-card",
        "cursor-default",
        className
      )}
      style={
        {
          "--glow": glowColor,
        } as React.CSSProperties
      }
    >
      {/* Grain texture overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
          backgroundSize: "150px",
        }}
      />

      {/* Hover glow border */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 rounded-2xl opacity-0 transition-opacity duration-300"
        whileHover={{ opacity: 1 }}
        style={{ boxShadow: `inset 0 0 0 1px ${glowColor}, 0 0 24px ${glowColor}` }}
      />

      {/* Content sits above the pseudo-layers */}
      <div className="relative z-10 h-full">{children}</div>
    </motion.article>
  );
}
