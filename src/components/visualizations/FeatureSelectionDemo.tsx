"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Feature {
  name: string;
  relevant: boolean;
}

const FEATURES: Feature[] = [
  { name: "Area (sq ft)", relevant: true },
  { name: "Bedrooms", relevant: true },
  { name: "Location", relevant: true },
  { name: "Age (years)", relevant: true },
  { name: "Owner Instagram Followers", relevant: false },
  { name: "Random ID", relevant: false },
];

export default function FeatureSelectionDemo() {
  const [selected, setSelected] = useState<boolean[]>([true, true, true, true, true, true]);
  const [pipelineRunning, setPipelineRunning] = useState(false);
  const [pipelineDone, setPipelineDone] = useState(false);

  const toggleFeature = (index: number) => {
    setSelected((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
    setPipelineDone(false);
  };

  const selectedCount = selected.filter(Boolean).length;

  let complexity: string;
  let overfitRisk: string;
  if (selectedCount <= 2) {
    complexity = "Low";
    overfitRisk = "Low";
  } else if (selectedCount <= 4) {
    complexity = "Medium";
    overfitRisk = "Medium";
  } else {
    complexity = "High";
    overfitRisk = "High";
  }

  // Reduce overfitting risk when irrelevant features are removed
  const irrelevantSelected = FEATURES.filter((f, i) => !f.relevant && selected[i]).length;
  if (irrelevantSelected === 0 && selectedCount > 0) overfitRisk = "Low";
  else if (irrelevantSelected > 0 && selectedCount > 3) overfitRisk = "High";

  const runPipeline = useCallback(() => {
    setPipelineRunning(true);
    setPipelineDone(false);
    setTimeout(() => {
      setPipelineRunning(false);
      setPipelineDone(true);
    }, 1500);
  }, []);

  const pipelineOpacity = pipelineRunning ? 0.6 : 1;

  return (
    <div className="border-[3px] border-black bg-[#F2F0EA] p-6">
      <h2 className="text-2xl font-bold font-mono mb-2">Feature Selection</h2>
      <p className="text-sm text-gray-600 mb-6">
        Choose which features to include in your model. Remove irrelevant features to reduce overfitting.
      </p>

      {/* Feature toggles */}
      <div className="mb-6 space-y-2">
        {FEATURES.map((feature, i) => (
          <motion.div
            key={feature.name}
            className={`flex items-center gap-3 border-[3px] border-black px-4 py-3 ${
              selected[i] ? "bg-[#E5FF00]/30" : "bg-gray-200 opacity-50"
            }`}
            animate={{ opacity: selected[i] ? 1 : 0.45 }}
          >
            <button
              onClick={() => toggleFeature(i)}
              className={`w-12 h-6 rounded-full border-2 border-black flex items-center transition-colors ${
                selected[i] ? "bg-[#E5FF00]" : "bg-gray-300"
              }`}
            >
              <motion.div
                className="w-4 h-4 bg-black rounded-full ml-0.5"
                animate={{ x: selected[i] ? 24 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`font-mono text-sm font-bold flex-1 ${selected[i] ? "" : "line-through"}`}>
              {feature.name}
            </span>
            <span
              className={`font-mono text-xs px-2 py-0.5 border-2 border-black font-bold ${
                feature.relevant
                  ? "bg-green-200"
                  : "bg-red-200"
              }`}
            >
              {feature.relevant ? "RELEVANT" : "IRRELEVANT"}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Pipeline visualization */}
      <div className="border-[3px] border-black bg-white p-4 mb-6 shadow-[4px_4px_0_black]">
        <div className="font-mono text-xs font-bold mb-3">PIPELINE</div>
        <div className="flex items-center justify-center gap-2 flex-wrap text-xs font-mono">
          {/* ALL FEATURES */}
          <div className={`border-2 border-black px-3 py-2 ${pipelineRunning ? "bg-yellow-100" : "bg-[#F2F0EA]"}`} style={{ opacity: pipelineOpacity }}>
            <div className="text-[10px] font-bold mb-1">ALL FEATURES</div>
            {FEATURES.map((f, i) => (
              <div key={i} className={`text-[10px] ${selected[i] ? "" : "line-through text-gray-400"}`}>
                {f.name}
              </div>
            ))}
          </div>

          {/* Arrow */}
          <motion.div
            animate={{ x: pipelineRunning ? [0, 5, 0] : 0 }}
            transition={{ repeat: pipelineRunning ? Infinity : 0, duration: 0.6 }}
            className="text-lg font-bold"
          >
            →
          </motion.div>

          {/* SELECTED FEATURES */}
          <div
            className={`border-2 border-black px-3 py-2 ${
              pipelineRunning ? "bg-yellow-100" : pipelineDone ? "bg-[#E5FF00]/50" : "bg-[#F2F0EA]"
            }`}
            style={{ opacity: pipelineOpacity }}
          >
            <div className="text-[10px] font-bold mb-1">SELECTED ({selectedCount})</div>
            {FEATURES.map((f, i) =>
              selected[i] ? (
                <div key={i} className="text-[10px]">
                  {f.name}
                </div>
              ) : null
            )}
            {selectedCount === 0 && <div className="text-[10px] text-gray-400">none</div>}
          </div>

          <motion.div
            animate={{ x: pipelineRunning ? [0, 5, 0] : 0 }}
            transition={{ repeat: pipelineRunning ? Infinity : 0, duration: 0.6, delay: 0.2 }}
            className="text-lg font-bold"
          >
            →
          </motion.div>

          {/* MODEL */}
          <div
            className={`border-2 border-black px-3 py-2 ${
              pipelineRunning ? "bg-yellow-100" : pipelineDone ? "bg-[#E5FF00]/50" : "bg-[#F2F0EA]"
            }`}
            style={{ opacity: pipelineOpacity }}
          >
            <div className="text-[10px] font-bold">MODEL</div>
          </div>

          <motion.div
            animate={{ x: pipelineRunning ? [0, 5, 0] : 0 }}
            transition={{ repeat: pipelineRunning ? Infinity : 0, duration: 0.6, delay: 0.4 }}
            className="text-lg font-bold"
          >
            →
          </motion.div>

          {/* PREDICTION */}
          <div
            className={`border-2 border-black px-3 py-2 ${
              pipelineRunning ? "bg-yellow-100" : pipelineDone ? "bg-[#E5FF00]" : "bg-[#F2F0EA]"
            }`}
            style={{ opacity: pipelineOpacity }}
          >
            <div className="text-[10px] font-bold">PREDICTION</div>
          </div>
        </div>
      </div>

      {/* Metrics panel */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "SELECTED", value: `${selectedCount}/6` },
          { label: "MODEL COMPLEXITY", value: complexity },
          { label: "OVERFITTING RISK", value: overfitRisk },
        ].map((m) => (
          <div key={m.label} className="border-[3px] border-black p-3 bg-white shadow-[2px_2px_0_black] text-center">
            <div className="text-[10px] font-mono text-gray-500 mb-1">{m.label}</div>
            <div className="font-mono text-lg font-bold">{m.value}</div>
          </div>
        ))}
      </div>

      {/* Explanation boxes */}
      <div className="space-y-3 mb-6">
        {[
          "Removing IRRELEVANT features reduces overfitting",
          "Fewer features = faster training and better interpretability",
          "Domain knowledge helps identify which features matter",
        ].map((text, i) => (
          <div key={i} className="border-l-[5px] border-[#E5FF00] border-y border-r border-black px-3 py-2 bg-white text-xs font-mono">
            {text}
          </div>
        ))}
      </div>

      {/* Run button */}
      <motion.button
        onClick={runPipeline}
        disabled={pipelineRunning}
        className={`w-full font-mono text-sm font-bold border-[3px] border-black px-4 py-3 shadow-[4px_4px_0_black] transition-colors ${
          pipelineRunning ? "bg-gray-300 cursor-not-allowed" : "bg-[#E5FF00] hover:bg-[#d4ee00] cursor-pointer"
        }`}
        whileTap={!pipelineRunning ? { x: 4, y: 4, boxShadow: "0px 0px 0 black" } : {}}
      >
        {pipelineRunning ? "RUNNING..." : pipelineDone ? "SELECTION COMPLETE ✓" : "RUN SELECTION"}
      </motion.button>
    </div>
  );
}
