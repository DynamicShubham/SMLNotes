"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import TopNav from "./TopNav";
import Sidebar from "./Sidebar";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      setSearchOpen(true);
    }
    if (e.key === "Escape") {
      setSearchOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <>
      <TopNav
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>

      {searchOpen && (
        <SearchModal onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
}

function SearchModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Array<{ topicId: string; unitId: number; title: string; definition: string; matchType: string; matchText: string }>>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const input = document.getElementById("search-input");
    input?.focus();
  }, []);

  useEffect(() => {
    import("@/lib/search").then(({ buildSearchIndex, search }) => {
      import("@/lib/content").then(({ allUnits }) => {
        const index = buildSearchIndex(allUnits);
        const res = search(query, index);
        setResults(res);
      });
    });
  }, [query]);

  const handleSelect = (result: typeof results[0]) => {
    router.push(`/unit/${result.unitId}/${result.topicId}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="relative w-full max-w-xl mx-4 bg-[var(--bg)] border-[3px] border-black shadow-[6px_6px_0_black]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b-2 border-black px-4">
          <span className="text-xs font-mono font-bold mr-3">SEARCH</span>
          <input
            id="search-input"
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
            placeholder="Search topics, concepts, formulas..."
            className="flex-1 py-3 bg-transparent font-mono text-sm outline-none placeholder:text-gray-400"
          />
          <button
            onClick={onClose}
            className="text-xs font-mono px-2 py-1 border border-black hover:bg-black hover:text-[var(--bg)] transition-colors"
          >
            ESC
          </button>
        </div>

        {results.length > 0 && (
          <div className="max-h-80 overflow-y-auto">
            {results.map((result, i) => (
              <button
                key={`${result.topicId}-${result.matchType}-${i}`}
                onClick={() => handleSelect(result)}
                onMouseEnter={() => setSelectedIndex(i)}
                className={`w-full text-left px-4 py-3 border-b border-black/10 transition-colors ${
                  i === selectedIndex ? "bg-black text-[var(--bg)]" : "hover:bg-black/5"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono font-bold opacity-50">
                    {result.unitId}.{result.topicId.split(".")[1]}
                  </span>
                  <span className="text-xs font-heading font-bold">
                    {result.title}
                  </span>
                  <span className={`text-[9px] font-mono px-1 border ${
                    i === selectedIndex ? "border-white/30" : "border-black/20"
                  }`}>
                    {result.matchType.toUpperCase()}
                  </span>
                </div>
                <p className={`text-[11px] line-clamp-2 ${
                  i === selectedIndex ? "opacity-70" : "opacity-50"
                }`}>
                  {result.matchText.slice(0, 150)}
                  {result.matchText.length > 150 ? "..." : ""}
                </p>
              </button>
            ))}
          </div>
        )}

        {query && results.length === 0 && (
          <div className="px-4 py-8 text-center">
            <p className="text-xs font-mono opacity-50">NO RESULTS FOUND</p>
          </div>
        )}

        {!query && (
          <div className="px-4 py-6 text-center">
            <p className="text-xs font-mono opacity-50">
              TYPE TO SEARCH ACROSS ALL TOPICS
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
