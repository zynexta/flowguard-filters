"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      dir="ltr"
      role="group"
      aria-label="Language switcher"
      className={cn(
        "relative inline-flex items-center border border-neutral-300 bg-[#F6F7F8] p-0.5 select-none shrink-0",
        compact ? "h-9" : "h-10"
      )}
    >
      {(["en", "ar"] as const).map((lang) => {
        const active = locale === lang;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLocale(lang)}
            className={cn(
              "relative z-10 flex items-center justify-center px-2.5 text-[11px] font-black uppercase tracking-wider transition-colors duration-200",
              compact ? "h-7.5 min-w-[34px]" : "h-8.5 min-w-[38px]",
              active ? "text-white" : "text-neutral-600 hover:text-neutral-900"
            )}
          >
            {active && (
              <motion.span
                layoutId={compact ? "lang-pill-mobile" : "lang-pill-desktop"}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 bg-[#8B1218]"
              />
            )}
            <span>{lang === "en" ? "EN" : "AR"}</span>
          </button>
        );
      })}
    </div>
  );
}

