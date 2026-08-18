"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { TopicContent } from "@/data/unit1";
import type { TopicNavigation } from "@/lib/content";
import { getTopicStatus, setTopicStatus, type TopicStatus } from "@/lib/progress";
import MathBlock from "@/components/ui/MathBlock";
import VisualizationRenderer from "@/components/topic/VisualizationRenderer";

interface TopicPageProps {
  topic: TopicContent;
  unitNumber: number;
  prevTopic: TopicNavigation | null;
  nextTopic: TopicNavigation | null;
}

const STATUS_OPTIONS: { value: TopicStatus; label: string; color: string }[] = [
  { value: "not-started", label: "NOT STARTED", color: "bg-gray-200 dark:bg-zinc-800 text-gray-800 dark:text-zinc-200" },
  { value: "in-progress", label: "IN PROGRESS", color: "bg-yellow-300 dark:bg-yellow-400 text-black" },
  { value: "completed", label: "COMPLETED", color: "bg-[var(--accent)] text-black" },
];

export default function TopicPage({
  topic,
  unitNumber,
  prevTopic,
  nextTopic,
}: TopicPageProps) {
  const [status, setStatus] = useState<TopicStatus>(() => getTopicStatus(topic.id));

  function cycleStatus() {
    const idx = STATUS_OPTIONS.findIndex((s) => s.value === status);
    const next = STATUS_OPTIONS[(idx + 1) % STATUS_OPTIONS.length];
    setStatus(next.value);
    setTopicStatus(topic.id, next.value);
  }

  const currentStatus = STATUS_OPTIONS.find((s) => s.value === status)!;

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-8">
      {/* HEADER */}
      <div className="mb-2 flex items-center gap-3">
        <span className="font-mono text-xs font-bold opacity-40">
          UNIT {String(unitNumber).padStart(2, "0")}
        </span>
        <span className="font-mono text-xs font-bold opacity-40">·</span>
        <span className="font-mono text-xs font-bold opacity-40">
          TOPIC {String(topic.topicNumber).padStart(2, "0")}
        </span>
      </div>

      <div className="flex items-start justify-between gap-4 mb-6">
        <h1 className="font-heading text-3xl lg:text-5xl font-bold tracking-tight leading-[1.05]">
          {topic.title.toUpperCase()}
        </h1>
        <button
          onClick={cycleStatus}
          className={`shrink-0 border-2 border-black px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider cursor-pointer transition-colors ${currentStatus.color}`}
        >
          {currentStatus.label}
        </button>
      </div>

      <p className="text-sm font-bold opacity-70 mb-6 max-w-2xl leading-relaxed">
        {topic.definition}
      </p>

      {/* THICK DIVIDER */}
      <div className="border-t-[3px] border-black mb-10" />

      {/* CONCEPT */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-black text-[var(--bg)] flex items-center justify-center font-mono text-xs font-bold">
            01
          </div>
          <h2 className="font-heading text-lg font-bold tracking-tight">CONCEPT</h2>
        </div>

        <div className="space-y-8">
          {topic.sections.map((section) => (
            <div key={section.id}>
              <h3 className="font-heading text-base font-bold uppercase tracking-wide mb-3 border-b-2 border-black pb-1">
                {section.title}
              </h3>
              <div className="space-y-3">
                {section.content.map((paragraph, i) => (
                  <p key={i} className="text-sm leading-relaxed opacity-80">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VISUAL LAB */}
      {topic.hasVisualization && topic.visualizationId && (
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-black text-[var(--bg)] flex items-center justify-center font-mono text-xs font-bold">
              02
            </div>
            <h2 className="font-heading text-lg font-bold tracking-tight">VISUAL LAB</h2>
          </div>
          <VisualizationRenderer visualizationId={topic.visualizationId} />
        </section>
      )}

      {/* MATHEMATICAL VIEW */}
      {topic.formula && (
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-black text-[var(--bg)] flex items-center justify-center font-mono text-xs font-bold">
              03
            </div>
            <h2 className="font-heading text-lg font-bold tracking-tight">
              MATHEMATICAL VIEW
            </h2>
          </div>

          <div className="border-[3px] border-black p-6 mb-4">
            <MathBlock latex={topic.formula.latex} display className="text-center text-lg" />
          </div>

          <div className="border-2 border-black mb-4">
            <div className="bg-black text-[var(--bg)] px-4 py-2 text-[10px] font-mono font-bold tracking-widest">
              VARIABLES
            </div>
            <div className="divide-y divide-black">
              {topic.formula.variables.map((v) => (
                <div key={v.symbol} className="flex items-start gap-4 px-4 py-3">
                  <code className="font-mono text-sm font-bold whitespace-nowrap shrink-0">
                    {v.symbol}
                  </code>
                  <span className="text-sm opacity-80">{v.meaning}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-l-4 border-[var(--accent)] pl-4 py-2">
            <p className="text-xs font-mono font-bold uppercase tracking-wider mb-1 opacity-50">
              INTERPRETATION
            </p>
            <p className="text-sm leading-relaxed opacity-80">
              {topic.formula.interpretation}
            </p>
          </div>
        </section>
      )}

      {/* KEY TAKEAWAYS */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-black text-[var(--bg)] flex items-center justify-center font-mono text-xs font-bold">
            04
          </div>
          <h2 className="font-heading text-lg font-bold tracking-tight">
            KEY TAKEAWAYS
          </h2>
        </div>

        <ul className="space-y-3">
          {topic.keyTakeaways.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-1 w-2 h-2 bg-[var(--accent)] border border-black shrink-0" />
              <span className="text-sm leading-relaxed opacity-80">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* EXAM FOCUS */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-[var(--accent)] text-black flex items-center justify-center font-mono text-xs font-bold border-2 border-black">
            05
          </div>
          <h2 className="font-heading text-lg font-bold tracking-tight">EXAM FOCUS</h2>
        </div>

        <ul className="space-y-3">
          {topic.examFocus.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-1 w-2 h-2 bg-[var(--accent)] border border-black shrink-0" />
              <span className="text-sm leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* COMMON MISTAKES */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-black text-[var(--bg)] flex items-center justify-center font-mono text-xs font-bold">
            06
          </div>
          <h2 className="font-heading text-lg font-bold tracking-tight">
            COMMON MISTAKES
          </h2>
        </div>

        <div className="space-y-3">
          {topic.commonMistakes.map((mistake, i) => (
            <div
              key={i}
              className="border-2 border-black bg-white px-4 py-3 flex items-start gap-3"
            >
              <span className="text-lg leading-none shrink-0 mt-0.5">⚠</span>
              <span className="text-sm leading-relaxed opacity-80">{mistake}</span>
            </div>
          ))}
        </div>
      </section>

      {/* NAVIGATION */}
      <div className="border-t-[3px] border-black pt-6 flex items-center justify-between gap-4">
        {prevTopic ? (
          <Link
            href={`/unit/${prevTopic.unitId}/${prevTopic.topicId}`}
            className="btn-brutal text-xs"
          >
            <ChevronLeft size={14} />
            <span className="hidden sm:inline truncate max-w-[180px]">
              {prevTopic.title}
            </span>
            <span className="sm:hidden">PREV</span>
          </Link>
        ) : (
          <div />
        )}
        {nextTopic ? (
          <Link
            href={`/unit/${nextTopic.unitId}/${nextTopic.topicId}`}
            className="btn-brutal-accent text-xs"
          >
            <span className="hidden sm:inline truncate max-w-[180px]">
              {nextTopic.title}
            </span>
            <span className="sm:hidden">NEXT</span>
            <ChevronRight size={14} />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
