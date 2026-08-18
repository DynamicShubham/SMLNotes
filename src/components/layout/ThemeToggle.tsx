"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme";

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export default function ThemeToggle({ showLabel = false, className = "" }: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        type="button"
        className={`flex items-center justify-center gap-1.5 px-2.5 py-1.5 border-2 border-black dark:border-white font-mono text-xs font-bold transition-all opacity-0 ${className}`}
        aria-label="Toggle theme"
      >
        <span className="w-3.5 h-3.5" />
        {showLabel && <span>THEME</span>}
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`
        flex items-center justify-center gap-1.5 px-2.5 py-1.5
        border-2 border-black dark:border-white
        bg-[var(--bg)] text-[var(--fg)]
        font-mono text-xs font-bold
        hover:bg-[var(--accent)] hover:text-black dark:hover:text-black
        active:translate-x-[1px] active:translate-y-[1px]
        transition-all cursor-pointer select-none
        ${className}
      `}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {isDark ? (
        <>
          <Sun size={14} className="text-[var(--accent)] group-hover:text-black" />
          {showLabel && <span className="tracking-wider">LIGHT</span>}
        </>
      ) : (
        <>
          <Moon size={14} />
          {showLabel && <span className="tracking-wider">DARK</span>}
        </>
      )}
    </button>
  );
}
