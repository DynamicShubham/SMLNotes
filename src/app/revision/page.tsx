"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, BookOpen } from "lucide-react";
import { allUnits } from "@/lib/content";
import MathBlock from "@/components/ui/MathBlock";

interface TopicRevision {
  unitNumber: number;
  unitTitle: string;
  topicId: string;
  topicNumber: number;
  title: string;
  definition: string;
  keyTakeaways: string[];
  formula?: { latex: string; variables: { symbol: string; meaning: string }[] };
  commonMistakes: string[];
  examFocus: string[];
}

function collectTopics(): TopicRevision[] {
  const items: TopicRevision[] = [];
  for (const unit of allUnits) {
    for (const topic of unit.topics) {
      items.push({
        unitNumber: unit.number,
        unitTitle: unit.title,
        topicId: topic.id,
        topicNumber: topic.topicNumber,
        title: topic.title,
        definition: topic.definition,
        keyTakeaways: topic.keyTakeaways,
        formula: topic.formula
          ? { latex: topic.formula.latex, variables: topic.formula.variables }
          : undefined,
        commonMistakes: topic.commonMistakes,
        examFocus: topic.examFocus,
      });
    }
  }
  return items;
}

export default function RevisionPage() {
  const topics = collectTopics();
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  function toggle(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function expandAll() {
    setExpanded(new Set(topics.map((t) => t.topicId)));
  }

  function collapseAll() {
    setExpanded(new Set());
  }

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-2">
        <BookOpen size={24} />
        <h1 className="font-heading text-3xl lg:text-5xl font-bold tracking-tight">
          QUICK REVISION
        </h1>
      </div>

      <p className="text-sm opacity-70 max-w-2xl mb-6 leading-relaxed">
        Collapsible cheat-sheets for every topic. Expand what you need, collapse the rest.
      </p>

      <div className="flex items-center gap-3 mb-8">
        <button onClick={expandAll} className="btn-brutal text-xs">
          EXPAND ALL
        </button>
        <button onClick={collapseAll} className="btn-brutal text-xs">
          COLLAPSE ALL
        </button>
      </div>

      <div className="border-t-[3px] border-black mb-6" />

      <div className="space-y-3">
        {topics.map((topic) => {
          const isOpen = expanded.has(topic.topicId);

          return (
            <div key={topic.topicId} className="border-2 border-black">
              <button
                onClick={() => toggle(topic.topicId)}
                className="w-full flex items-center justify-between px-4 py-3 text-left cursor-pointer hover:bg-black/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold opacity-40">
                    {String(topic.unitNumber).padStart(2, "0")}.{String(topic.topicNumber).padStart(2, "0")}
                  </span>
                  <span className="font-heading text-sm font-bold tracking-tight">
                    {topic.title.toUpperCase()}
                  </span>
                </div>
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {isOpen && (
                <div className="border-t-2 border-black px-4 py-4 space-y-5">
                  {/* DEFINITION */}
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-50 mb-1">
                      DEFINITION
                    </h4>
                    <p className="text-sm leading-relaxed opacity-80">{topic.definition}</p>
                  </div>

                  {/* KEY POINTS */}
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-50 mb-1">
                      KEY POINTS
                    </h4>
                    <ul className="space-y-1">
                      {topic.keyTakeaways.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-[var(--accent)] border border-black shrink-0" />
                          <span className="opacity-80">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* FORMULA */}
                  {topic.formula && (
                    <div>
                      <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-50 mb-1">
                        FORMULA
                      </h4>
                      <div className="border-2 border-black p-4 inline-block">
                        <MathBlock latex={topic.formula.latex} display />
                      </div>
                      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                        {topic.formula.variables.map((v) => (
                          <div key={v.symbol} className="flex items-start gap-2 text-xs">
                            <code className="font-mono font-bold shrink-0">{v.symbol}</code>
                            <span className="opacity-60">{v.meaning}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* COMMON MISTAKES */}
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-50 mb-1">
                      COMMON MISTAKE{topic.commonMistakes.length > 1 ? "S" : ""}
                    </h4>
                    <div className="space-y-1">
                      {topic.commonMistakes.map((m, i) => (
                        <div key={i} className="border-l-4 border-black pl-3 py-1">
                          <p className="text-sm opacity-80">{m}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* EXAM TIP */}
                  <div>
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-50 mb-1">
                      EXAM TIP{topic.examFocus.length > 1 ? "S" : ""}
                    </h4>
                    <ul className="space-y-1">
                      {topic.examFocus.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-[var(--accent)] border border-black shrink-0" />
                          <span className="opacity-80">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <footer className="border-t-2 border-black mt-12 pt-4 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] font-mono opacity-40">
          <span>ML//NOTES — QUICK REVISION</span>
          <span>{topics.length} TOPICS</span>
        </div>
      </footer>
    </div>
  );
}
