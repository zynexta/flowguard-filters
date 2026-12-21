import React from "react";
import { cn } from "@/lib/utils";

interface FlowGuardLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
  compact?: boolean;
}

export function FlowGuardLogo({
  variant = "light",
  showTagline = false,
  className,
  compact = false,
}: FlowGuardLogoProps) {
  const isDarkBg = variant === "dark";
  const guardColor = isDarkBg ? "#FFFFFF" : "#171717";
  const gColor = isDarkBg ? "#FFFFFF" : "#171717";

  return (
    <div className={cn("inline-flex flex-col select-none", className)}>
      <div className="flex items-center gap-2.5">
        {/* Circular FG Monogram */}
        <svg
          viewBox="0 0 64 64"
          className={cn(compact ? "h-8 w-8" : "h-10 w-10", "shrink-0")}
          aria-hidden="true"
        >
          {/* Top & Bottom Red Arcs */}
          <path
            d="M 10 24 A 24 24 0 0 1 56 22"
            fill="none"
            stroke="#D71920"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M 11 43 A 24 24 0 0 0 54 44"
            fill="none"
            stroke="#D71920"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Stylized italic F in Red */}
          <path
            d="M 16 20 L 34 20 L 32.5 25.5 L 22 25.5 L 20.8 30 L 30 30 L 28.5 35 L 19.5 35 L 17 44 L 11 44 Z"
            fill="#D71920"
          />
          {/* Stylized italic G in Black/White */}
          <path
            d="M 48 25 C 45 21 37 21 33.5 26 C 30.5 30.5 31 38 35.5 41.5 C 39.5 44.5 46 43.5 49.5 39 L 51 32.5 L 40.5 32.5 L 39.5 36.8 L 44.8 36.8 C 43.5 39.2 40 39.5 38 38 C 35.8 36.2 36 31.5 37.8 28.8 C 39.5 26.2 43.5 26 45.2 28.2 Z"
            fill={gColor}
          />
        </svg>

        {/* Wordmark + FILTERS bar */}
        <div className="flex flex-col leading-none">
          <div className="flex items-baseline tracking-tight">
            <span
              className={cn(
                "font-black italic tracking-tighter",
                compact ? "text-xl" : "text-2xl sm:text-[26px]"
              )}
              style={{ color: "#D71920" }}
            >
              Flow
            </span>
            <span
              className={cn(
                "font-black italic tracking-tighter",
                compact ? "text-xl" : "text-2xl sm:text-[26px]"
              )}
              style={{ color: guardColor }}
            >
              Guard
            </span>
          </div>

          <div className="mt-0.5 flex items-center gap-1.5">
            <span className="h-[2.5px] flex-1 bg-[#D71920]" />
            <span
              className="text-[9px] sm:text-[10px] font-extrabold italic tracking-[0.26em] uppercase"
              style={{ color: guardColor }}
            >
              FILTERS
            </span>
            <span className="h-[2.5px] flex-1 bg-[#D71920]" />
          </div>
        </div>
      </div>

      {showTagline && (
        <span
          className={cn(
            "mt-1.5 text-[9px] font-semibold tracking-[0.18em] uppercase",
            isDarkBg ? "text-[#BFC0C2]" : "text-neutral-600"
          )}
        >
          QUALITY FILTRATION FOR A CLEANER TOMORROW
        </span>
      )}
    </div>
  );
}
