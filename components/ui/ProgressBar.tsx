"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  value: number; // 0–100
  color?: string;
}

export function ProgressBar({ value, color = "#00d4ff" }: ProgressBarProps) {
  return (
    <div className="w-full h-1.5 rounded-full bg-bg-raised overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        initial={{ width: "0%" }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
        style={{ background: color }}
      />
    </div>
  );
}
