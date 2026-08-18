"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { allUnits } from "@/lib/content";
import MathBlock from "@/components/ui/MathBlock";

export default function FormulasPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function copyLatex(latex: string, id: string) {
    try {
      await navigator.clipboard.writeText(latex);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
      <h1 className="font-heading text-4xl lg:text-6xl font-bold tracking-tight leading-[0.95] mb-2">
        FORMULA WALL
      </h1>
      <p className="text-sm opacity-70 max-w-2xl mb-8 leading-relaxed">
        Every formula from every topic, organized by unit. Click copy to grab the LaTeX.
      </p>

      <div className="border-t-[3px] border-black mb-10" />

      {allUnits.map((unit) => {
        const formulas = unit.topics.filter((t) => t.formula);
        if (formulas.length === 0) return null;

        return (
          <section key={unit.id} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-black text-[var(--bg)] flex items-center justify-center font-mono text-xs font-bold">
                {String(unit.number).padStart(2, "0")}
              </div>
              <h2 className="font-heading text-lg font-bold tracking-tight uppercase">
                {unit.title}
              </h2>
            </div>

            <div className="space-y-6">
              {formulas.map((topic) => {
                const f = topic.formula!;
                const formulaId = `${unit.number}-${topic.id}`;
                return (
                  <div key={topic.id} className="border-[3px] border-black">
                    <div className="flex items-center justify-between bg-black text-[var(--bg)] px-4 py-2">
                      <span className="text-[10px] font-mono font-bold tracking-widest">
                        {String(unit.number).padStart(2, "0")}.{String(topic.topicNumber).padStart(2, "0")} — {topic.title.toUpperCase()}
                      </span>
                      <button
                        onClick={() => copyLatex(f.latex, formulaId)}
                        className="flex items-center gap-1 text-[10px] font-mono font-bold bg-[var(--bg)] text-black px-2 py-0.5 border border-black cursor-pointer hover:bg-[var(--accent)] transition-colors"
                      >
                        {copiedId === formulaId ? (
                          <>
                            <Check size={10} />
                            COPIED
                          </>
                        ) : (
                          <>
                            <Copy size={10} />
                            COPY
                          </>
                        )}
                      </button>
                    </div>

                    <div className="p-6 border-b-2 border-black">
                      <MathBlock latex={f.latex} display className="text-lg" />
                    </div>

                    <div className="divide-y divide-black">
                      <div className="px-4 py-3">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-50 block mb-2">
                          VARIABLES
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                          {f.variables.map((v) => (
                            <div key={v.symbol} className="flex items-start gap-3 text-sm">
                              <code className="font-mono font-bold whitespace-nowrap shrink-0">
                                {v.symbol}
                              </code>
                              <span className="opacity-70">{v.meaning}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="px-4 py-3">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-50 block mb-1">
                          INTERPRETATION
                        </span>
                        <p className="text-sm leading-relaxed opacity-80">{f.interpretation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      <footer className="border-t-2 border-black mt-12 pt-4 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] font-mono opacity-40">
          <span>ML//NOTES — FORMULA WALL</span>
          <span>
            {allUnits.reduce(
              (acc, u) => acc + u.topics.filter((t) => t.formula).length,
              0
            )}{" "}
            FORMULAS
          </span>
        </div>
      </footer>
    </div>
  );
}
