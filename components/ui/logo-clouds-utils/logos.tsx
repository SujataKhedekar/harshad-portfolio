import * as React from "react";
import { cn } from "@/lib/utils";

export type MonogramIconProps = {
  className?: string;
  style?: React.CSSProperties;
};

function initialsOf(name: string) {
  return name
    .split(/[\s&.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function monogram(name: string) {
  const initials = initialsOf(name);

  return function MonogramIcon({ className, style }: MonogramIconProps) {
    return (
      <span
        style={style}
        className={cn(
          "flex items-center justify-center rounded-full border font-display text-xs font-semibold leading-none",
          "border-current/30 bg-current/10",
          className,
        )}
      >
        {initials}
      </span>
    );
  };
}

type LogoDef = {
  name: string;
  color: string;
  Icon: React.ComponentType<MonogramIconProps>;
};

const PALETTE = ["#C2F22E", "#F16B0D", "#ffffff", "#9ad1ff", "#f5bd24", "#e9b79b"];

const NAMES = [
  "Sharpsell.ai",
  "Filter Coffee Co.",
  "Logicloop & Realtte",
  "Primarc Peacan",
  "Webshakers",
  "Lirante",
  "Sugee",
  "Cinetrade",
];

export const LOGOS: LogoDef[] = NAMES.map((name, index) => ({
  name,
  color: PALETTE[index % PALETTE.length],
  Icon: monogram(name),
}));
