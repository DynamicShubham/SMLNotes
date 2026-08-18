"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu } from "lucide-react";
import { getOverallProgress } from "@/lib/progress";
import { getAllTopicIds } from "@/lib/content";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/unit/1", label: "UNIT 01" },
  { href: "/unit/2", label: "UNIT 02" },
  { href: "/lab", label: "VISUAL LAB" },
  { href: "/formulas", label: "FORMULAS" },
  { href: "/revision", label: "REVISION" },
] as const;

interface TopNavProps {
  onToggleSidebar: () => void;
  onOpenSearch: () => void;
}

export default function TopNav({ onToggleSidebar, onOpenSearch }: TopNavProps) {
  const pathname = usePathname();
  const [progress] = useState(() => {
    if (typeof window === "undefined") return 0;
    const ids = getAllTopicIds();
    return getOverallProgress(ids).percentage;
  });

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-black bg-[var(--bg)] transition-colors">
      <div className="flex h-14 items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden flex items-center justify-center w-8 h-8 border-2 border-black hover:bg-black hover:text-[var(--bg)] transition-colors cursor-pointer"
            aria-label="Toggle sidebar"
          >
            <Menu size={18} />
          </button>

          <Link href="/" className="flex items-baseline gap-0 select-none">
            <span className="font-heading text-lg font-bold tracking-tight">
              ML
            </span>
            <span className="font-heading text-lg font-bold text-[var(--accent)]">
              {"//"}
            </span>
            <span className="font-heading text-lg font-bold tracking-tight">
              NOTES
            </span>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-0">
          {NAV_LINKS.map((link, i) => (
            <div key={link.href} className="flex items-center">
              {i > 0 && (
                <span className="text-gray-400 mx-2 select-none">/</span>
              )}
              <Link
                href={link.href}
                className={`text-xs font-heading font-semibold tracking-widest px-2 py-1 transition-colors ${
                  pathname.startsWith(link.href)
                    ? "bg-black text-[var(--bg)]"
                    : "hover:bg-black/5"
                }`}
              >
                {link.label}
              </Link>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 border-2 border-black text-xs font-heading font-semibold hover:bg-black hover:text-[var(--bg)] transition-colors cursor-pointer"
            aria-label="Search"
          >
            <Search size={14} />
            <span className="hidden sm:inline">SEARCH</span>
            <kbd className="hidden sm:inline text-[10px] opacity-50">⌘K</kbd>
          </button>

          <div className="hidden sm:flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold tracking-wider">
              PROGRESS
            </span>
            <div className="w-24 h-3 border-2 border-black bg-white relative">
              <div
                className="h-full bg-[var(--accent)] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[10px] font-mono font-bold">
              {progress}%
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
