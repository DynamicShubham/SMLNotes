"use client";

import { motion } from "motion/react";

const traditionalSteps = [
  { label: "RULES", desc: "Hand-crafted rules by developers" },
  { label: "DATA", desc: "Structured input data" },
  { label: "PROGRAM", desc: "Explicit logic & conditionals" },
  { label: "OUTPUT", desc: "Deterministic results" },
];

const mlSteps = [
  { label: "DATA", desc: "Historical examples" },
  { label: "LABELS", desc: "Known correct answers" },
  { label: "LEARNING", desc: "Algorithm discovers patterns" },
  { label: "MODEL", desc: "Learned mathematical function" },
  { label: "PREDICTION", desc: "Inferred results on new data" },
];

function Arrow({ direction = "right" }: { direction?: "right" | "down" }) {
  if (direction === "down") {
    return (
      <div className="flex justify-center py-2">
        <div className="w-0.5 h-6 bg-black relative">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent border-t-black" />
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center px-1 sm:px-2">
      <div className="h-0.5 w-4 sm:w-8 bg-black relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[5px] border-b-[5px] border-l-[6px] border-t-transparent border-b-transparent border-l-black" />
      </div>
    </div>
  );
}

function PipelineBox({
  label,
  desc,
  index,
  variant,
}: {
  label: string;
  desc: string;
  index: number;
  variant: "traditional" | "ml";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: variant === "traditional" ? -30 : 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 + index * 0.15, duration: 0.4 }}
      className={`
        border-2 border-black px-3 py-2 sm:px-4 sm:py-3
        shadow-[4px_4px_0_black]
        ${
          variant === "ml" && label === "LEARNING"
            ? "bg-[var(--accent)]"
            : "bg-[var(--bg)]"
        }
      `}
    >
      <div className="font-heading text-xs sm:text-sm font-bold tracking-wider uppercase text-center">
        {label}
      </div>
      <div className="font-mono text-[10px] sm:text-xs text-center text-gray-500 mt-0.5">
        {desc}
      </div>
    </motion.div>
  );
}

export default function ProgrammingComparison() {
  return (
    <div className="w-full border-2 border-black bg-[var(--bg)] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <motion.h3
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-6"
      >
        Programming Paradigms
      </motion.h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Traditional Programming */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="border-2 border-black p-4 bg-gray-50"
        >
          <div className="font-heading text-sm sm:text-base font-bold tracking-wider uppercase text-center mb-4 pb-2 border-b-2 border-black">
            Traditional Programming
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center w-full justify-center">
              <PipelineBox
                label={traditionalSteps[0].label}
                desc={traditionalSteps[0].desc}
                index={0}
                variant="traditional"
              />
              <span className="mx-1 font-mono text-xs text-gray-400">+</span>
              <PipelineBox
                label={traditionalSteps[1].label}
                desc={traditionalSteps[1].desc}
                index={1}
                variant="traditional"
              />
            </div>
            <Arrow direction="down" />
            <PipelineBox
              label={traditionalSteps[2].label}
              desc={traditionalSteps[2].desc}
              index={2}
              variant="traditional"
            />
            <Arrow direction="down" />
            <PipelineBox
              label={traditionalSteps[3].label}
              desc={traditionalSteps[3].desc}
              index={3}
              variant="traditional"
            />
          </div>
          <div className="mt-4 p-2 border border-black/20 bg-white/50 font-mono text-[10px] sm:text-xs text-gray-600 text-center">
            Developer writes explicit rules → Computer follows them
          </div>
        </motion.div>

        {/* Machine Learning */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="border-2 border-black p-4 bg-gray-50"
        >
          <div className="font-heading text-sm sm:text-base font-bold tracking-wider uppercase text-center mb-4 pb-2 border-b-2 border-black">
            Machine Learning
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center w-full justify-center">
              <PipelineBox
                label={mlSteps[0].label}
                desc={mlSteps[0].desc}
                index={0}
                variant="ml"
              />
              <span className="mx-1 font-mono text-xs text-gray-400">+</span>
              <PipelineBox
                label={mlSteps[1].label}
                desc={mlSteps[1].desc}
                index={1}
                variant="ml"
              />
            </div>
            <Arrow direction="down" />
            <PipelineBox
              label={mlSteps[2].label}
              desc={mlSteps[2].desc}
              index={2}
              variant="ml"
            />
            <Arrow direction="down" />
            <PipelineBox
              label={mlSteps[3].label}
              desc={mlSteps[3].desc}
              index={3}
              variant="ml"
            />
            <Arrow direction="down" />
            <PipelineBox
              label={mlSteps[4].label}
              desc={mlSteps[4].desc}
              index={4}
              variant="ml"
            />
          </div>
          <div className="mt-4 p-2 border border-black/20 bg-white/50 font-mono text-[10px] sm:text-xs text-gray-600 text-center">
            Machine discovers rules from data → Model predicts new outcomes
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-4 text-center"
      >
        <span className="inline-block border-2 border-black px-3 py-1 font-heading text-xs sm:text-sm font-bold tracking-wider uppercase bg-[var(--accent)]">
          Key Insight: ML learns the rules instead of being programmed with them
        </span>
      </motion.div>
    </div>
  );
}
