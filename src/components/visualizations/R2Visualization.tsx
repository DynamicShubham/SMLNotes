"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";

const DATA = [
  { x: 1, y: 2 },
  { x: 2, y: 4 },
  { x: 3, y: 5 },
  { x: 4, y: 4 },
  { x: 5, y: 5 },
  { x: 6, y: 7 },
  { x: 7, y: 8 },
  { x: 8, y: 7 },
  { x: 9, y: 9 },
  { x: 10, y: 10 },
];

function computeStats(actual: number[], predicted: number[]) {
  const mean = actual.reduce((s, v) => s + v, 0) / actual.length;
  let ssTot = 0;
  let ssRes = 0;
  for (let i = 0; i < actual.length; i++) {
    ssTot += (actual[i] - mean) ** 2;
    ssRes += (actual[i] - predicted[i]) ** 2;
  }
  const ssReg = ssTot - ssRes;
  const r2 = ssTot === 0 ? 1 : 1 - ssRes / ssTot;
  return { ssTot, ssReg, ssRes, r2, mean };
}

export default function R2Visualization() {
  const [fitPercent, setFitPercent] = useState(50);

  const actual = useMemo(() => DATA.map((d) => d.y), []);
  const mean = useMemo(() => actual.reduce((s, v) => s + v, 0) / actual.length, [actual]);

  const predicted = useMemo(() => {
    return actual.map((y) => mean + (fitPercent / 100) * (y - mean));
  }, [actual, mean, fitPercent]);

  const stats = useMemo(() => computeStats(actual, predicted), [actual, predicted]);

  const maxBar = 440;
  const barScale = stats.ssTot === 0 ? 0 : 1;
  const ssRegWidth = stats.ssTot === 0 ? 0 : (stats.ssReg / stats.ssTot) * maxBar * barScale;
  const ssResWidth = stats.ssTot === 0 ? 0 : (stats.ssRes / stats.ssTot) * maxBar * barScale;

  const r2Display = Math.max(0, Math.min(1, stats.r2));

  let message = "";
  if (r2Display > 0.8) message = "Model explains most of the variance";
  else if (r2Display >= 0.4) message = "Model explains some variance";
  else message = "Model explains little variance";

  return (
    <div className="border-[3px] border-black bg-[#F2F0EA] p-6">
      <h2 className="text-2xl font-bold font-mono mb-2">R² — Coefficient of Determination</h2>
      <p className="text-sm text-gray-600 mb-6">
        Proportion of variance in the target explained by the model.
      </p>

      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="font-mono text-sm font-bold">MODEL FIT QUALITY:</span>
          <span className="font-mono text-lg font-bold bg-[#E5FF00] px-2 border-2 border-black shadow-[2px_2px_0_black]">
            {fitPercent}%
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={fitPercent}
          onChange={(e) => setFitPercent(Number(e.target.value))}
          className="w-full h-3 bg-black appearance-none cursor-pointer accent-[#E5FF00]"
        />
        <div className="flex justify-between text-xs font-mono text-gray-500 mt-1">
          <span>0% (mean only)</span>
          <span>100% (perfect fit)</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="mb-4">
          <div className="font-mono text-xs font-bold mb-1">1. TOTAL VARIATION (SStot)</div>
          <motion.div
            className="h-10 bg-gray-300 border-2 border-black"
            animate={{ width: maxBar }}
            transition={{ duration: 0.3 }}
          />
          <div className="font-mono text-xs mt-1">
            SStot = Σ(yᵢ - ȳ)² = <span className="font-bold">{stats.ssTot.toFixed(2)}</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="font-mono text-xs font-bold mb-1">2. EXPLAINED VARIATION (SSreg)</div>
          <motion.div
            className="h-10 bg-[#E5FF00] border-2 border-black"
            animate={{ width: Math.max(0, ssRegWidth) }}
            transition={{ duration: 0.4 }}
          />
          <div className="font-mono text-xs mt-1">
            SSreg = Σ(ŷᵢ - ȳ)² = <span className="font-bold">{stats.ssReg.toFixed(2)}</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="font-mono text-xs font-bold mb-1">3. RESIDUAL VARIATION (SSres)</div>
          <motion.div
            className="h-10 bg-gray-700 border-2 border-black"
            animate={{ width: Math.max(0, ssResWidth) }}
            transition={{ duration: 0.4 }}
          />
          <div className="font-mono text-xs mt-1">
            SSres = Σ(yᵢ - ŷᵢ)² = <span className="font-bold">{stats.ssRes.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="border-[3px] border-black bg-white p-4 mb-4 shadow-[4px_4px_0_black]">
        <div className="text-center mb-3">
          <span className="text-sm font-mono">R² = 1 − SSres / SStot</span>
        </div>
        <div className="text-center mb-3">
          <InlineMath math={`R^2 = 1 - \\frac{${stats.ssRes.toFixed(2)}}{${stats.ssTot.toFixed(2)}}`} />
        </div>
        <div className="text-center">
          <span className="font-mono text-3xl font-bold border-2 border-black bg-[#E5FF00] px-4 py-2 inline-block shadow-[3px_3px_0_black]">
            R² = {r2Display.toFixed(4)}
          </span>
        </div>
      </div>

      <div className="border-[3px] border-black bg-white p-3 mb-4 shadow-[2px_2px_0_black]">
        <div className="font-mono text-sm font-bold">
          SStot = SSreg + SSres
        </div>
        <div className="font-mono text-sm mt-1">
          {stats.ssTot.toFixed(2)} = {stats.ssReg.toFixed(2)} + {stats.ssRes.toFixed(2)}
        </div>
      </div>

      <div className="border-[3px] border-black p-3 bg-[#E5FF00]/30">
        <p className="font-mono text-sm font-bold">{message}</p>
        <p className="text-xs text-gray-600 mt-1">
          The model explains {r2Display.toFixed(1)}% of the proportion of variance in the target variable.
        </p>
      </div>
    </div>
  );
}
