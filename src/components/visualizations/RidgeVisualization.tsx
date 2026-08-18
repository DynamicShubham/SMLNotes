"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import { ridgeRegression } from "@/lib/ml/regularization";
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

export default function RidgeVisualization() {
  const [lambdaIdx, setLambdaIdx] = useState(0);
  const lambda = LAMBDA_OPTIONS[lambdaIdx];
  const degree = 3;

  const olsResult = useMemo(() => {
    const r = ridgeRegression(DATA, degree, 0);
    const metrics = computeAllFromData(DATA, r.coefficients);
    return { ...r, metrics };
  }, []);

  const currentResult = useMemo(() => {
    const r = ridgeRegression(DATA, degree, lambda);
    const metrics = computeAllFromData(DATA, r.coefficients);
    return { ...r, metrics };
  }, [lambda]);

  const coeffLabels = ["Intercept", "x", "x²", "x³"];
  const coeffIdxStart = 0;

  const maxAbsCoeff = useMemo(() => {
    const allVals = [...olsResult.coefficients, ...currentResult.coefficients].map(Math.abs);
    return Math.max(...allVals, 1);
  }, [olsResult.coefficients, currentResult.coefficients]);

  const barWidth = 200;

  return (
    <div className="border-[3px] border-black bg-[#F2F0EA] p-6">
      <h2 className="text-2xl font-bold font-mono mb-2">Ridge (L2) Regression</h2>
      <p className="text-sm text-gray-600 mb-1">
        Shrinks coefficients toward zero by adding an L2 penalty.
      </p>
      <div className="font-mono text-xs text-gray-500 mb-6">
        <InlineMath math={"\\text{Loss} + \\lambda \\sum \\beta_j^2"} />
      </div>

      {/* Lambda slider */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="font-mono text-sm font-bold">λ (lambda):</span>
          <span className="font-mono text-lg font-bold bg-[#E5FF00] px-3 border-2 border-black shadow-[2px_2px_0_black]">
            {LAMBDA_LABELS[lambda]}
          </span>
          {lambda === 0 && (
            <span className="font-mono text-xs bg-gray-200 border border-black px-2 py-0.5">
              Equivalent to OLS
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

      {/* Coefficient bar chart */}
      <div className="border-[3px] border-black bg-white p-4 mb-6 shadow-[4px_4px_0_black]">
        <div className="font-mono text-xs font-bold mb-3">COEFFICIENT COMPARISON</div>
        <div className="space-y-3">
          {coeffLabels.map((label, i) => {
            const olsVal = olsResult.coefficients[i];
            const curVal = currentResult.coefficients[i];
            const olsBarW = Math.abs(olsVal) / maxAbsCoeff * barWidth;
            const curBarW = Math.abs(curVal) / maxAbsCoeff * barWidth;
            const olsSign = olsVal >= 0;
            const curSign = curVal >= 0;

            return (
              <div key={i}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold w-20">{label}</span>
                  <span className="font-mono text-[10px] text-gray-500 w-24 text-right">
                    OLS: {olsVal.toFixed(2)}
                  </span>
                </div>
                {/* OLS bar */}
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[10px] w-8 text-right text-gray-400">OLS</span>
                  <div className="flex-1 h-4 bg-gray-100 border border-gray-300 relative">
                    <div className="absolute top-0 h-full bg-gray-300" style={{ width: olsBarW }} />
                  </div>
                </div>
                {/* Current bar */}
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] w-8 text-right text-gray-400">R</span>
                  <div className="flex-1 h-4 bg-gray-100 border border-black relative">
                    <motion.div
                      className="h-full bg-[#E5FF00] border-r border-black"
                      animate={{ width: curBarW }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                  </div>
                  <span className="font-mono text-[10px] font-bold w-24">
                    {curVal.toFixed(2)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "TRAINING MSE", value: currentResult.metrics.mse.toFixed(4) },
          { label: "REGULARIZATION PENALTY", value: (lambda * currentResult.coefficients.slice(1).reduce((s, c) => s + c * c, 0)).toFixed(4) },
          {
            label: "TOTAL OBJECTIVE",
            value: (currentResult.metrics.mse + lambda * currentResult.coefficients.slice(1).reduce((s, c) => s + c * c, 0)).toFixed(4),
          },
        ].map((m) => (
          <div key={m.label} className="border-[3px] border-black p-3 bg-white shadow-[2px_2px_0_black]">
            <div className="text-[10px] font-mono text-gray-500 mb-1">{m.label}</div>
            <div className="font-mono text-sm font-bold">{m.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 border-l-[5px] border-[#E5FF00] border-y border-r border-black px-3 py-2 bg-white text-xs font-mono">
        As λ increases, coefficients shrink toward zero but never reach exactly zero.
        This is Ridge regression&apos;s key property — it penalizes large coefficients.
      </div>
    </div>
  );
}
