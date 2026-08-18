"use client";

import Link from "next/link";
import { allUnits } from "@/lib/content";
import { getUnitProgress, getOverallProgress } from "@/lib/progress";
import { getAllTopicIds } from "@/lib/content";
import { ArrowRight, BookOpen, FlaskConical } from "lucide-react";

const LAB_ITEMS = [
  { title: "Linear Regression", href: "/unit/2/2.1" },
  { title: "Bias / Variance", href: "/unit/1/1.6" },
  { title: "Polynomial Regression", href: "/unit/2/2.4" },
  { title: "MSE Calculator", href: "/unit/2/2.5" },
  { title: "R² Visualization", href: "/unit/2/2.7" },
  { title: "Ridge / Lasso", href: "/unit/2/2.10" },
];

export default function HomePage() {
  const [progress] = useState(() => {
    if (typeof window === "undefined") return 0;
    const ids = getAllTopicIds();
    return getOverallProgress(ids).percentage;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
      {/* Hero */}
      <section className="mb-12">
        <div className="border-[3px] border-black p-6 lg:p-10 relative">
          <div className="absolute top-0 right-0 bg-[var(--accent)] border-b-[3px] border-l-[3px] border-black px-3 py-1">
            <span className="text-[10px] font-mono font-bold tracking-widest">
              INTERACTIVE ML NOTES
            </span>
          </div>

          <h1 className="font-heading text-5xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-4 mt-4">
            MACHINE
            <br />
            LEARNING
          </h1>
          <h2 className="font-heading text-2xl lg:text-4xl font-bold tracking-tight mb-8 text-gray-600">
            INTERACTIVE
            <br />
            NOTES
          </h2>

          <div className="flex flex-wrap gap-4 mb-8 text-[11px] font-mono font-bold tracking-wider">
            <div className="flex items-center gap-2">
              <span className="opacity-40">COURSE</span>
              <span>SUPERVISED LEARNING + REGRESSION</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="opacity-40">UNITS</span>
              <span>02</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="opacity-40">TOPICS</span>
              <span>18+</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="opacity-40">VISUAL LABS</span>
              <span>08+</span>
            </div>
          </div>

          <p className="font-heading text-lg lg:text-xl font-bold max-w-xl mb-8 leading-tight">
            STOP MEMORIZING.
            <br />
            <span className="text-[var(--accent)] bg-black px-1">SEE THE MODEL.</span>
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/unit/1/1.1" className="btn-brutal-accent">
              <BookOpen size={16} />
              START UNIT 01
            </Link>
            <Link href="/lab" className="btn-brutal">
              <FlaskConical size={16} />
              OPEN VISUAL LAB
            </Link>
          </div>
        </div>
      </section>

      {/* Units */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-black text-[var(--bg)] flex items-center justify-center font-mono text-xs font-bold">
            01
          </div>
          <h3 className="font-heading text-lg font-bold tracking-tight">
            UNITS
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allUnits.map((unit) => {
            const p = getUnitProgress(
              unit.number,
              unit.topics.map((t) => t.id)
            );
            return (
              <Link
                key={unit.id}
                href={`/unit/${unit.number}/${unit.topics[0]?.id}`}
                className="group border-[3px] border-black p-5 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_black] transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="font-mono text-xs font-bold opacity-40">
                    UNIT {String(unit.number).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-xs font-bold">
                    {p.completed}/{p.total} TOPICS
                  </span>
                </div>
                <h4 className="font-heading text-xl font-bold tracking-tight mb-2">
                  {unit.title.toUpperCase()}
                </h4>
                <p className="text-xs opacity-60 mb-4 leading-relaxed">
                  {unit.description}
                </p>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-1 h-2 border border-black bg-white">
                    <div
                      className="h-full bg-[var(--accent)] transition-all"
                      style={{ width: `${p.percentage}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] font-bold">
                    {p.percentage}%
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs font-heading font-bold group-hover:gap-2 transition-all">
                  OPEN UNIT
                  <ArrowRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Visual Lab */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-black text-[var(--bg)] flex items-center justify-center font-mono text-xs font-bold">
            02
          </div>
          <h3 className="font-heading text-lg font-bold tracking-tight">
            VISUAL LAB
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {LAB_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group border-2 border-black p-4 hover:bg-black hover:text-[var(--bg)] transition-colors"
            >
              <FlaskConical size={20} className="mb-2 opacity-50" />
              <h4 className="font-heading text-sm font-bold tracking-tight mb-1">
                {item.title.toUpperCase()}
              </h4>
              <div className="text-[10px] font-mono opacity-50 group-hover:opacity-70">
                OPEN LAB →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-black pt-4 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] font-mono opacity-40">
          <span>ML//NOTES — INTERACTIVE MACHINE LEARNING NOTES</span>
          <span>BUILT FOR LEARNING</span>
        </div>
      </footer>
    </div>
  );
}
