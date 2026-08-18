"use client";

import Link from "next/link";
import { FlaskConical } from "lucide-react";
import { allUnits } from "@/lib/content";

interface LabItem {
  title: string;
  description: string;
  href: string;
}

function collectLabs(): LabItem[] {
  const items: LabItem[] = [];
  for (const unit of allUnits) {
    for (const topic of unit.topics) {
      if (topic.hasVisualization) {
        items.push({
          title: topic.title,
          description: topic.definition,
          href: `/unit/${unit.number}/${topic.id}`,
        });
      }
    }
  }
  return items;
}

export default function LabPage() {
  const labs = collectLabs();

  return (
    <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-6">
        <FlaskConical size={24} />
        <h1 className="font-heading text-3xl lg:text-5xl font-bold tracking-tight">
          VISUAL LAB
        </h1>
      </div>

      <p className="text-sm opacity-70 max-w-2xl mb-8 leading-relaxed">
        Interactive visualizations to build intuition. Click any card to open the lab
        embedded in its topic page.
      </p>

      <div className="border-t-[3px] border-black mb-8" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {labs.map((lab) => (
          <Link
            key={lab.href}
            href={lab.href}
            className="group border-[3px] border-black p-5 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_black] transition-all"
          >
            <FlaskConical size={20} className="mb-3 opacity-50 group-hover:opacity-100 transition-opacity" />
            <h3 className="font-heading text-sm font-bold tracking-tight mb-1 group-hover:underline">
              {lab.title.toUpperCase()}
            </h3>
            <p className="text-[11px] opacity-50 leading-relaxed line-clamp-2 mb-3">
              {lab.description}
            </p>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-40 group-hover:opacity-80 transition-opacity">
              OPEN LAB →
            </span>
          </Link>
        ))}
      </div>

      <footer className="border-t-2 border-black mt-12 pt-4 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] font-mono opacity-40">
          <span>ML//NOTES — VISUAL LAB</span>
          <span>{labs.length} INTERACTIVE LABS</span>
        </div>
      </footer>
    </div>
  );
}
