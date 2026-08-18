"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

interface WorkflowStep {
  number: number;
  title: string;
  definition: string;
  example: string;
  whyItMatters: string;
}

const steps: WorkflowStep[] = [
  {
    number: 1,
    title: "PROBLEM DEFINITION",
    definition: "Define what problem you're solving and what success looks like.",
    example: "Predicting house prices",
    whyItMatters: "Ensures you solve the right problem",
  },
  {
    number: 2,
    title: "DATA COLLECTION",
    definition: "Gather relevant, sufficient, and quality data.",
    example: "Collecting housing data from MLS",
    whyItMatters: "Data quality determines model ceiling",
  },
  {
    number: 3,
    title: "DATA EXPLORATION",
    definition: "Understand data distributions, patterns, and anomalies.",
    example: "Plotting price vs area scatter",
    whyItMatters: "Informs preprocessing decisions",
  },
  {
    number: 4,
    title: "DATA PREPROCESSING",
    definition: "Handle missing values, outliers, and data types.",
    example: "Imputing missing bedrooms with median",
    whyItMatters: "Garbage in, garbage out",
  },
  {
    number: 5,
    title: "FEATURE ENGINEERING",
    definition: "Create new features or transform existing ones.",
    example: "Age from date of birth",
    whyItMatters: "Good features are more important than complex models",
  },
  {
    number: 6,
    title: "TRAIN/TEST SPLIT",
    definition: "Split data to evaluate generalization.",
    example: "80% train, 20% test",
    whyItMatters: "Prevents overfitting assessment",
  },
  {
    number: 7,
    title: "MODEL SELECTION",
    definition: "Choose appropriate algorithm(s).",
    example: "Linear regression for continuous target",
    whyItMatters: "No free lunch theorem",
  },
  {
    number: 8,
    title: "MODEL TRAINING",
    definition: "Fit the model to training data.",
    example: "OLS finds best coefficients",
    whyItMatters: "Where learning happens",
  },
  {
    number: 9,
    title: "MODEL EVALUATION",
    definition: "Measure model performance on unseen data.",
    example: "Calculate RMSE on test set",
    whyItMatters: "Estimates real-world performance",
  },
  {
    number: 10,
    title: "HYPERPARAMETER TUNING",
    definition: "Optimize model hyperparameters.",
    example: "Tuning regularization λ",
    whyItMatters: "Balances bias and variance",
  },
  {
    number: 11,
    title: "DEPLOYMENT",
    definition: "Put model into production.",
    example: "Deploy as API endpoint",
    whyItMatters: "Model must serve predictions reliably",
  },
  {
    number: 12,
    title: "MONITORING",
    definition: "Track model performance over time.",
    example: "Monitor prediction drift",
    whyItMatters: "Data drift degrades models silently",
  },
];

function StepBox({
  step,
  isExpanded,
  onToggle,
  index,
}: {
  step: WorkflowStep;
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.35 }}
    >
      <button
        onClick={onToggle}
        className={`
          w-full border-2 border-black text-left cursor-pointer transition-all
          shadow-[4px_4px_0_black]
          ${isExpanded ? "bg-black text-[var(--bg)]" : "bg-[var(--bg)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0_black]"}
        `}
      >
        <div className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3">
          <span
            className={`
              font-mono text-[10px] sm:text-xs font-bold border px-1.5 py-0.5 shrink-0
              ${isExpanded ? "border-[var(--bg)] bg-[var(--accent)] text-black" : "border-black bg-white"}
            `}
          >
            {String(step.number).padStart(2, "0")}
          </span>
          <span className="font-heading text-[10px] sm:text-xs font-bold tracking-wider uppercase flex-1 truncate">
            {step.title}
          </span>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown size={14} />
          </motion.div>
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-2 border-t-0 border-black bg-white"
          >
            <div className="p-3 sm:p-4 space-y-2">
              <div className="border-2 border-black p-2 bg-[var(--bg)]">
                <div className="font-heading text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-gray-500 mb-0.5">
                  What
                </div>
                <p className="font-body text-[11px] sm:text-xs">{step.definition}</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="border-2 border-black p-2 bg-blue-50">
                  <div className="font-heading text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-gray-500 mb-0.5">
                    Example
                  </div>
                  <p className="font-mono text-[10px] sm:text-[11px]">{step.example}</p>
                </div>
                <div className="border-2 border-black p-2 bg-yellow-50">
                  <div className="font-heading text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-gray-500 mb-0.5">
                    Why It Matters
                  </div>
                  <p className="font-body text-[10px] sm:text-[11px]">{step.whyItMatters}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {index < steps.length - 1 && (
        <div className="flex justify-center">
          <div className="w-0.5 h-3 bg-black" />
        </div>
      )}
    </motion.div>
  );
}

export default function MLWorkflow() {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  return (
    <div className="w-full border-2 border-black bg-[var(--bg)] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <h3 className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-6">
        ML Workflow — 12 Steps
      </h3>

      <div className="max-w-xl mx-auto space-y-0">
        {steps.map((step, index) => (
          <StepBox
            key={step.number}
            step={step}
            isExpanded={expandedStep === step.number}
            onToggle={() =>
              setExpandedStep(expandedStep === step.number ? null : step.number)
            }
            index={index}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6 text-center"
      >
        <div className="inline-block border-2 border-black px-3 py-1 font-mono text-[10px] sm:text-xs bg-gray-50 shadow-[2px_2px_0_black]">
          Click any step to expand details
        </div>
      </motion.div>
    </div>
  );
}
