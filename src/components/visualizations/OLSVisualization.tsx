"use client";

import { useState, useMemo, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import { simpleLinearRegression, predict } from "@/lib/ml/regression";
import { computeSSE } from "@/lib/ml/metrics";
import type { DataPoint } from "@/lib/ml/types";

const DEFAULT_DATA: DataPoint[] = [
  { x: 1, y: 30 }, { x: 2, y: 35 }, { x: 3, y: 42 }, { x: 4, y: 48 },
  { x: 5, y: 55 }, { x: 6, y: 58 }, { x: 7, y: 65 }, { x: 8, y: 72 },
  { x: 9, y: 78 }, { x: 10, y: 85 },
];

const VB_W = 600;
const VB_H = 400;
const PAD = { top: 20, right: 20, bottom: 50, left: 60 };
const PW = VB_W - PAD.left - PAD.right;
const PH = VB_H - PAD.top - PAD.bottom;

function scale(data: DataPoint[]) {
  const xs = data.map((p) => p.x);
  const ys = data.map((p) => p.y);
  const xLo = Math.min(...xs) - 1;
  const xHi = Math.max(...xs) + 1;
  const yLo = Math.min(...ys) - 5;
  const yHi = Math.max(...ys) + 5;
  return {
    xS: (v: number) => PAD.left + ((v - xLo) / (xHi - xLo)) * PW,
    yS: (v: number) => PAD.top + PH - ((v - yLo) / (yHi - yLo)) * PH,
    xLo,
    xHi,
    yLo,
    yHi,
  };
}

export default function OLSVisualization() {
  const [beta1, setBeta1] = useState(5.8);
  const [beta0, setBeta0] = useState(24);
  const svgRef = useRef<SVGSVGElement>(null);

  const data = DEFAULT_DATA;
  const { xS, yS, xLo, xHi, yLo, yHi } = useMemo(() => scale(data), []);

  const olsResult = useMemo(() => simpleLinearRegression(data), []);
  const bestCoeffs = [olsResult.intercept, ...olsResult.coefficients];

  const currentCoeffs = useMemo(() => [beta0, beta1], [beta0, beta1]);

  const currentPredictions = useMemo(
    () => data.map((p) => predict(p.x, currentCoeffs)),
    [data, currentCoeffs]
  );
  const bestPredictions = useMemo(
    () => data.map((p) => predict(p.x, bestCoeffs)),
    [data, bestCoeffs]
  );

  const currentSSE = useMemo(
    () => computeSSE(data.map((p) => p.y), currentPredictions),
    [data, currentPredictions]
  );
  const bestSSE = useMemo(
    () => computeSSE(data.map((p) => p.y), bestPredictions),
    [data, bestPredictions]
  );

  const nearOptimal = bestSSE > 0 ? currentSSE / bestSSE < 1.05 : currentSSE === 0;

  const lineX1 = xLo;
  const lineX2 = xHi;
  const lineY1 = beta0 + beta1 * xLo;
  const lineY2 = beta0 + beta1 * xHi;

  return (
    <div className="w-full border-[3px] border-black bg-[#F2F0EA] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <motion.h3
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-4"
      >
        OLS Cost Function
      </motion.h3>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 border-2 border-black bg-white overflow-hidden">
          <svg ref={svgRef} viewBox={`0 0 ${VB_W} ${VB_H}`} className="w-full h-auto">
            <line x1={PAD.left} y1={VB_H - PAD.bottom} x2={VB_W - PAD.right} y2={VB_H - PAD.bottom} stroke="black" strokeWidth="2" />
            <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={VB_H - PAD.bottom} stroke="black" strokeWidth="2" />
            <text x={VB_W / 2} y={VB_H - 4} textAnchor="middle" className="fill-black font-mono text-[11px] font-bold uppercase">X</text>
            <text x={12} y={VB_H / 2} textAnchor="middle" transform={`rotate(-90, 12, ${VB_H / 2})`} className="fill-black font-mono text-[11px] font-bold uppercase">Y</text>

            {data.map((p, i) => {
              const pred = currentPredictions[i];
              const err = p.y - pred;
              const absErr = Math.abs(err);
              const maxErr = 40;
              const opacity = Math.min(absErr / maxErr, 1) * 0.8 + 0.2;
              return (
                <g key={i}>
                  <line
                    x1={xS(p.x)}
                    y1={yS(p.y)}
                    x2={xS(p.x)}
                    y2={yS(pred)}
                    stroke="black"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    opacity={opacity}
                  />
                  <text
                    x={xS(p.x) + 8}
                    y={yS((p.y + pred) / 2) + 4}
                    className="fill-black font-mono text-[9px]"
                    opacity={opacity}
                  >
                    {err.toFixed(1)}
                  </text>
                </g>
              );
            })}

            <line
              x1={xS(lineX1)}
              y1={yS(lineY1)}
              x2={xS(lineX2)}
              y2={yS(lineY2)}
              stroke="#E53935"
              strokeWidth="3"
            />

            {data.map((p, i) => (
              <circle key={i} cx={xS(p.x)} cy={yS(p.y)} r={5} fill="black" stroke="black" strokeWidth="2" />
            ))}
          </svg>
        </div>

        <div className="space-y-4">
          <div className="border-2 border-black bg-white p-4">
            <div className="font-mono text-xs font-bold uppercase tracking-wider mb-3">Controls</div>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider">Line Slope</label>
                  <span className="font-mono text-sm font-bold bg-[#E5FF00] px-2 py-0.5 border border-black">{beta1.toFixed(1)}</span>
                </div>
                <input
                  type="range" min={-2} max={8} step={0.1} value={beta1}
                  onChange={(e) => setBeta1(Number(e.target.value))}
                  className="w-full h-2 appearance-none cursor-pointer border-2 border-black bg-white"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider">Intercept</label>
                  <span className="font-mono text-sm font-bold bg-[#E5FF00] px-2 py-0.5 border border-black">{beta0.toFixed(0)}</span>
                </div>
                <input
                  type="range" min={0} max={100} step={1} value={beta0}
                  onChange={(e) => setBeta0(Number(e.target.value))}
                  className="w-full h-2 appearance-none cursor-pointer border-2 border-black bg-white"
                />
              </div>
            </div>
            <button
              onClick={() => { setBeta1(olsResult.coefficients[0]); setBeta0(olsResult.intercept); }}
              className="mt-3 w-full flex items-center justify-center gap-1 border-2 border-black px-3 py-1.5 font-mono text-xs font-bold uppercase bg-white hover:bg-gray-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            >
              <RotateCcw size={14} /> Reset to OLS
            </button>
          </div>

          <div className="border-2 border-black bg-white p-4">
            <div className="font-mono text-xs font-bold uppercase tracking-wider mb-2">SSE Values</div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs">Current SSE</span>
                <span className="font-mono text-sm font-bold">{currentSSE.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs">Best SSE</span>
                <span className="font-mono text-sm font-bold bg-[#E5FF00] px-2 py-0.5 border border-black">{bestSSE.toFixed(2)}</span>
              </div>
            </div>
            {nearOptimal && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mt-3 border-2 border-black bg-[#E5FF00] text-center py-2 font-mono text-xs font-bold uppercase tracking-wider"
              >
                Near Optimal
              </motion.div>
            )}
            <div className="mt-3 text-center">
              <InlineMath math="SSE = \sum(y_i - \hat{y}_i)^2" />
            </div>
          </div>

          <div className="border-2 border-black bg-white p-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider mb-1">OLS Solution</div>
            <div className="font-mono text-xs">
              β₀ = {olsResult.intercept.toFixed(2)}, β₁ = {olsResult.coefficients[0].toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
