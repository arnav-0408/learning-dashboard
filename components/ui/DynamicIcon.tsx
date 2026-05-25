"use client";

import {
  Atom, Network, Code2, Database, BookOpen,
  Cpu, Globe, Layers, Terminal, Braces, FlaskConical, Rocket,
  type LucideProps,
} from "lucide-react";
import type { ForwardRefExoticComponent, RefAttributes } from "react";

type LucideIcon = ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;

interface DynamicIconProps {
  name:       string;
  size?:      number;
  className?: string;
  style?:     React.CSSProperties;
}

const ICON_MAP: Record<string, LucideIcon> = {
  Atom, Network, Code2, Database, BookOpen,
  Cpu, Globe, Layers, Terminal, Braces, FlaskConical, Rocket,
};

export function DynamicIcon({ name, size = 20, className, style }: DynamicIconProps) {
  const Icon = ICON_MAP[name] ?? BookOpen;
  return <Icon size={size} className={className} style={style} strokeWidth={1.5} />;
}
