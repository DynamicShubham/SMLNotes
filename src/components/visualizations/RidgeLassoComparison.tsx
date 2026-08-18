"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import { ridgeRegression, lassoRegression } from "@/lib/ml/regularization";
import { computeAllFromData } from "@/lib/ml/metrics";
import type { DataPoint } from "@/lib/ml/types";

const DATA: DataPoint[] = [
  { x: 1, y: 2.1 },
  { x: 2, y: 7.8 },
  { x: 3, y: 18.2 },
  { x: 4, y: 33.5 },
  { x: 5, y: 54.1 },
  { x: 6, y: 80.8 },
  { x: 7, y: 114.2 },
  { x: 8, y: 154.9 },
];

const LAMBDA_OPTIONS = [0, 0.01, 0.1, 1, 10, 100, 1000];

const LAMBDA_LABELS: Record<number, string> = {
  0: "0",
  0.01: "0.01",
  0.1: "0.1",
  1: "1",
  10: "10",
  100: "100",
  1000: "1000",
};

const COEFF_LABELS = ["Intercept", "x", "x²", "x³"];

const COMPARISON_ROWS = [
  { property: "Penalty", ridge: <InlineMath math="\\beta^2" />, lasso: <InlineMath math="|\\beta|" /> },
  { property: "Coefficients", ridge: "Shrink toward 0", lasso: "Can become exactly 0" },
  { property: "Feature Selection", ridge: "No", lasso: "Yes" },
  { property: "Handles Multicollinearity", ridge: "Better", lasso: "Less stable" },
  { property: "When to use", ridge: "All features relevant", lasso: "Many irrelevant features" },
];

function CoefficientChart({
  coefficients,
  maxAbsCoeff,
  label,
}: {
  coefficients: number[];
  maxAbsCoeff: number;
  label: string;
}) {
  const barWidth = 160;
  return (
    <div className="border-[3px] border-black bg-white p-3 shadow-[2px_2px_0_black]">
      <div className="font-mono text-xs font-bold mb-2">{label}</div>
      <div className="space-y-2">
        {COEFF_LABELS.map((name, i) => {
          const val = coefficients[i];
          const barW = Math.abs(val) / maxAbsCoeff * barWidth;
          const isZero = i > 0 && Math.abs(val) < 1e-6;

          return (
            <div key={i}>
              <div className="flex items-center gap-1 mb-0.5">
                <span className={`font-mono text-[10px] font-bold w-16 ${isZero ? "line-through text-gray-400" : ""}`}>
                  {name}
                </span>
                {isZero && (
                  <span className="font-mono text-[8px] font-bold bg-[#E5FF00] border border-black px-1">
                    REMOVED
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                <div className="flex-1 h-4 bg-gray-100 border border-black relative">
                  <motion.div
                    className={`h-full ${isZero ? "bg-gray-300" : label.includes("Ridge") ? "bg-blue-300" : "bg-[#E5FF00]"} border-r border-black`}
                    animate={{ width: barW }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  />
                </div>
                <span className={`font-mono text-[10px] font-bold w-20 ${isZero ? "text-gray-400" : ""}`}>
                  {val.toFixed(2)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function RidgeLassoComparison() {
  const [lambdaIdx, setLambdaIdx] = useState(0);
  const lambda = LAMBDA_OPTIONS[lambdaIdx];
  const degree = 3;

  const ridgeResult = useMemo(() => {
    const r = ridgeRegression(DATA, degree, lambda);
    const metrics = computeAllFromData(DATA, r.coefficients);
    return { ...r, metrics };
  }, [lambda]);

  const lassoResult = useMemo(() => {
    const r = lassoRegression(DATA, degree, lambda);
    const metrics = computeAllFromData(DATA, r.coefficients);
    return { ...r, metrics };
  }, [lambda]);

  const maxAbsCoeff = useMemo(() => {
    const allVals = [...ridgeResult.coefficients, ...lassoResult.coefficients].map(Math.abs);
    return Math.max(...allVals, 1);
  }, [ridgeResult.coefficients, lassoResult.coefficients]);

  const lassoActive = lassoResult.coefficients.slice(1).filter((c) => Math.abs(c) > 1e-6).length;

  return (
    <div className="border-[3px] border-black bg-[#F2F0EA] p-6">
      <h2 className="text-2xl font-bold font-mono mb-2">Ridge vs Lasso</h2>
      <p className="text-sm text-gray-600 mb-6">
        Side-by-side comparison of L2 and L1 regularization.
      </p>

      {/* Lambda slider */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="font-mono text-sm font-bold">λ (lambda):</span>
          <span className="font-mono text-lg font-bold bg-[#E5FF00] px-3 border-2 border-black shadow-[2px_2px_0_black]">
            {LAMBDA_LABELS[lambda]}
          </span>
          {lambda === 0 && (
            <span className="font-mono text-xs bg-gray-200 border border-black px-2 py-0.5">
              Both equivalent to OLS
            </span>
          )}
        </div>
        <input
          type="range"
          min={0}
          max={LAMBDA_OPTIONS.length - 1}
          step={1}
          value={lambdaIdx}
          onChange={(e) => setLambdaIdx(Number(e.target.value))}
          className="w-full h-3 bg-black appearance-none cursor-pointer accent-[#E5FF00]"
        />
        <div className="flex justify-between text-[10px] font-mono text-gray-500 mt-1">
          {LAMBDA_OPTIONS.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>

      {/* Side-by-side charts */}
      <div className="grid gap-4 md:grid-cols-2 mb-6">
        <CoefficientChart coefficients={ridgeResult.coefficients} maxAbsCoeff={maxAbsCoeff} label="RIDGE (L2)" />
        <CoefficientChart coefficients={lassoResult.coefficients} maxAbsCoeff={maxAbsCoeff} label="LASSO (L1)" />
      </div>

      {/* Metrics comparison */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { label: "RIDGE MSE", value: ridgeResult.metrics.mse.toFixed(4) },
          { label: "LASSO MSE", value: lassoResult.metrics.mse.toFixed(4) },
        ].map((m) => (
          <div key={m.label} className="border-[3px] border-black p-3 bg-white shadow-[2px_2px_0_black]">
            <div className="text-[10px] font-mono text-gray-500 mb-1">{m.label}</div>
            <div className="font-mono text-sm font-bold">{m.value}</div>
          </div>
        ))}
      </div>

      {lassoActive < 3 && lambda > 0 && (
        <div className="mb-4 border-[3px] border-black bg-[#E5FF00]/30 px-3 py-2">
          <span className="font-mono text-xs font-bold">
            Lasso eliminated {3 - lassoActive} feature{3 - lassoActive > 1 ? "s" : ""} — coefficients are exactly zero.
          </span>
        </div>
      )}

      {/* Comparison table */}
      <div className="border-[3px] border-black overflow-hidden">
        <div className="bg-[#E5FF00] border-b-[3px] border-black px-4 py-2 font-mono text-sm font-bold">
          COMPARISON TABLE
        </div>
        <table className="w-full text-sm font-mono">
          <thead>
            <tr className="border-b-2 border-black">
              <th className="border-r-2 border-black px-3 py-2 text-left text-xs">Property</th>
              <th className="border-r-2 border-black px-3 py-2 text-left text-xs">Ridge (L2)</th>
              <th className="px-3 py-2 text-left text-xs">Lasso (L1)</th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON_ROWS.map((row, i) => (
              <tr key={i} className="border-b border-black last:border-b-0">
                <td className="border-r-2 border-black px-3 py-2 font-bold">{row.property}</td>
                <td className="border-r-2 border-black px-3 py-2 bg-blue-50">{row.ridge}</td>
                <td className="px-3 py-2 bg-[#E5FF00]/10">{row.lasso}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
