import { notFound } from "next/navigation";
import Link from "next/link";
import { getUnit, getAllTopicIds } from "@/lib/content";

export function generateStaticParams() {
  const ids = getAllTopicIds();
  const units = new Set<number>();
  for (const id of ids) {
    const u = Number(id.split(".")[0]);
    if (u) units.add(u);
  }
  return Array.from(units).map((unitId) => ({ unitId: String(unitId) }));
}

export default async function UnitPage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const { unitId } = await params;
  const num = Number(unitId);
  const unit = getUnit(num);

  if (!unit) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
      {/* HEADER */}
      <div className="mb-2 flex items-center gap-3">
        <span className="font-mono text-xs font-bold opacity-40">
          UNIT {String(unit.number).padStart(2, "0")}
        </span>
      </div>

      <h1 className="font-heading text-4xl lg:text-6xl font-bold tracking-tight leading-[0.95] mb-4">
        {unit.title.toUpperCase()}
      </h1>

      <p className="text-sm leading-relaxed opacity-70 max-w-2xl mb-8">
        {unit.description}
      </p>

      {/* THICK DIVIDER */}
      <div className="border-t-[3px] border-black mb-8" />

      {/* TOPICS */}
      <h2 className="font-heading text-lg font-bold tracking-tight mb-6">TOPICS</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {unit.topics.map((topic) => (
          <Link
            key={topic.id}
            href={`/unit/${unit.number}/${topic.id}`}
            className="group border-[3px] border-black p-5 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_black] transition-all"
          >
            <div className="flex items-start justify-between mb-2">
              <span className="font-mono text-xs font-bold opacity-40">
                {String(unit.number).padStart(2, "0")}.{String(topic.topicNumber).padStart(2, "0")}
              </span>
              {topic.hasVisualization && (
                <span className="text-[10px] font-mono font-bold bg-[var(--accent)] px-1.5 py-0.5 border border-black">
                  LAB
                </span>
              )}
            </div>
            <h3 className="font-heading text-base font-bold tracking-tight mb-2 group-hover:underline">
              {topic.title}
            </h3>
            <p className="text-xs opacity-60 leading-relaxed line-clamp-2">
              {topic.definition}
            </p>
          </Link>
        ))}
      </div>

      {/* FOOTER */}
      <div className="border-t-[3px] border-black mt-12 pt-6">
        <div className="flex items-center justify-between text-[10px] font-mono opacity-40">
          <span>ML//NOTES — UNIT {String(unit.number).padStart(2, "0")}</span>
          <span>{unit.topics.length} TOPICS</span>
        </div>
      </div>
    </div>
  );
}
