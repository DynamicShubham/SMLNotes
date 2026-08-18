"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { allUnits } from "@/lib/content";
import { getTopicStatus } from "@/lib/progress";
import { Check, Circle, Clock } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

function StatusIcon({ topicId }: { topicId: string }) {
  const status = getTopicStatus(topicId);
  if (status === "completed")
    return <Check size={10} className="text-green-600 dark:text-green-400 shrink-0" />;
  if (status === "in-progress")
    return <Clock size={10} className="text-amber-600 dark:text-amber-400 shrink-0" />;
  return <Circle size={10} className="text-gray-400 dark:text-gray-500 shrink-0" />;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-14 bottom-0 left-0 z-40 w-72 bg-[var(--bg)] border-r-[3px] border-black
          overflow-y-auto transition-transform duration-200
          lg:sticky lg:translate-x-0 lg:z-10
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="p-4">
          {allUnits.map((unit) => (
            <div key={unit.id} className="mb-6">
              <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-black">
                <span className="font-mono text-xs font-bold">
                  {String(unit.number).padStart(2, "0")}
                </span>
                <span className="font-heading text-xs font-bold tracking-wider uppercase">
                  {unit.title}
                </span>
              </div>

              <div className="space-y-0">
                {unit.topics.map((topic) => {
                  const href = `/unit/${unit.number}/${topic.id}`;
                  const isActive = pathname === href;

                  return (
                    <Link
                      key={topic.id}
                      href={href}
                      onClick={onClose}
                      className={`
                        flex items-center gap-2 px-2 py-2 text-xs font-mono transition-colors
                        ${
                          isActive
                            ? "bg-black text-[var(--bg)] font-bold"
                            : "hover:bg-black/5 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300"
                        }
                      `}
                    >
                      <StatusIcon topicId={topic.id} />
                      <span className="font-bold opacity-50 mr-1">
                        {topic.id}
                      </span>
                      <span className="truncate">{topic.title}</span>
                      {isActive && (
                        <span className="ml-auto w-2 h-2 bg-[var(--accent)]" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
}
