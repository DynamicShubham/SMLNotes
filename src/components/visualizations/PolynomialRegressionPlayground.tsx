"use client";

import { useState, useMemo, useCallback, useRef } from "react";
import { motion } from "motion/react";
import { RotateCcw, Plus, MousePointerClick } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import { polynomialRegression, predict } from "@/lib/ml/regression";
import { computeMSE } from "@/lib/ml/metrics";
import type { DataPoint } from "@/lib/ml/types";

const DEFAULT_TRAIN: DataPoint[] = [
  { x: 0, y: 1 }, { x: 0.5, y: 1.8 }, { x: 1, y: 2.5 }, { x: 1.5, y: 2.8 },
  { x: 2, y: 2.5 }, { x: 2.5, y: 1.8 }, { x: 3, y: 0.5 }, { x: 3.5, y: -0.8 },
  { x: 4, y: -1.5 }, { x: 4.5, y: -1.2 }, { x: 5, y: -0.5 }, { x: 5.5, y: 0.8 },
  { x: 6, y: 1.8 }, { x: 6.5, y: 2.2 }, { x: 7, y: 1.5 },
];

const VAL_DATA: DataPoint[] = [
  { x: 0.25, y: 1.5 }, { x: 1.25, y: 2.8 }, { x: 2.25, y: 2.2 },
  { x: 3.25, y: -0.2 }, { x: 4.25, y: -1.4 }, { x: 5.25, y: 0.2 },
  { x: 6.25, y: 2.0 },
];

const VB_W = 600;
const VB_H = 350;
const PAD = { top: 20, right: 20, bottom: 40, left: 50 };
const PW = VB_W - PAD.left - PAD.right;
const PH = VB_H - PAD.top - PAD.bottom;

function buildScale(data: DataPoint[]) {
  const xs = data.map((p) => p.x);
  const ys = data.map((p) => p.y);
  const xLo = Math.min(...xs) - 0.5;
  const xHi = Math.max(...xs) + 0.5;
  const yLo = Math.min(...ys) - 0.5;
  const yHi = Math.max(...ys) + 0.5;
  return {
    xS: (v: number) => PAD.left + ((v - xLo) / (xHi - xLo)) * PW,
    yS: (v: number) => PAD.top + PH - ((v - yLo) / (yHi - yLo)) * PH,
    xLo, xHi, yLo, yHi,
  };
}

function formatCoeff(c: number, power: number): string {
  if (Math.abs(c) < 1e-10) return "";
  const sign = c >= 0 ? "+ " : "- ";
  const abs = Math.abs(c);
  const num = abs === 1 && power > 0 ? "" : abs % 1 === 0 ? abs.toFixed(0) : abs.toFixed(3);
  if (power === 0) return `${c >= 0 ? "" : "-"}${num}`;
  if (power === 1) return `${sign}${num}x`;
  return `${sign}${num}x^{${power}}`;
}

export default function PolynomialRegressionPlayground() {
  const [degree, setDegree] = useState(1);
  const [data, setData] = useState<DataPoint[]>(DEFAULT_TRAIN);
  const [addMode, setAddMode] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const { xS, yS, xLo, xHi, yLo, yHi } = useMemo(() => buildScale(data), [data]);

  const result = useMemo(() => {
    if (data.length < degree + 1) return null;
    try {
      return polynomialRegression(data, degree);
    } catch {
      return null;
    }
  }, [data, degree]);

  const coeffs = result?.coefficients ?? [];

  const trainMSE = useMemo(() => {
    if (coeffs.length === 0 || data.length === 0) return 0;
    return computeMSE(
      data.map((p) => p.y),
      data.map((p) => predict(p.x, coeffs))
    );
  }, [data, coeffs]);

  const valMSE = useMemo(() => {
    if (coeffs.length === 0) return 0;
    return computeMSE(
      VAL_DATA.map((p) => p.y),
      VAL_DATA.map((p) => predict(p.x, coeffs))
    );
  }, [coeffs]);

  const fitLabel = useMemo(() => {
    if (trainMSE === 0) return "GOOD FIT";
    const ratio = valMSE / trainMSE;
    if (ratio > 3) return "OVERFITTING";
    if (ratio < 1.5) return "UNDERFITTING";
    return "GOOD FIT";
  }, [trainMSE, valMSE]);

  const fitColor = fitLabel === "GOOD FIT" ? "bg-[#E5FF00]" : fitLabel === "OVERFITTING" ? "bg-red-200" : "bg-blue-200";

  const curvePoints = useMemo(() => {
    if (coeffs.length === 0) return "";
    const steps = 200;
    const points: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const x = xLo + (i / steps) * (xHi - xLo);
      const y = predict(x, coeffs);
      points.push(`${xS(x).toFixed(1)},${yS(y).toFixed(1)}`);
    }
    return points.join(" ");
  }, [coeffs, xLo, xHi, xS, yS]);

  const equationStr = useMemo(() => {
    if (coeffs.length === 0) return "";
    return coeffs.map((c, i) => formatCoeff(c, i)).filter(Boolean).join(" ");
  }, [coeffs]);

  const handlePlotClick = useCallback(
    (e: React.MouseEvent) => {
      if (!addMode || !svgRef.current) return;
      const target = e.target as SVGElement;
      if (target.tagName === "circle") return;
      const rect = svgRef.current.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * VB_W;
      const sy = ((e.clientY - rect.top) / rect.height) * VB_H;
      const x = xLo + ((sx - PAD.left) / PW) * (xHi - xLo);
      const y = yLo + ((PAD.top + PH - sy) / PH) * (yHi - yLo);
      setData((prev) => [...prev, { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 }]);
    },
    [addMode, xLo, xHi, yLo, yHi]
  );

  return (
    <div className="w-full border-[3px] border-black bg-[#F2F0EA] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <motion.h3
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-4"
      >
        Polynomial Regression
      </motion.h3>

      <div className="flex flex-wrap gap-2 justify-center mb-4">
        <button
          onClick={() => setData(DEFAULT_TRAIN)}
          className="flex items-center gap-1 border-2 border-black px-3 py-1.5 font-mono text-xs font-bold uppercase bg-white hover:bg-gray-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        >
          <RotateCcw size={14} /> Reset
        </button>
        <button
          onClick={() => setAddMode(!addMode)}
          className={`flex items-center gap-1 border-2 border-black px-3 py-1.5 font-mono text-xs font-bold uppercase transition-all ${
            addMode ? "bg-[#E5FF00]" : "bg-white hover:bg-gray-100"
          }`}
        >
          {addMode ? <MousePointerClick size={14} /> : <Plus size={14} />}
          {addMode ? "Click to Add" : "Add Point"}
        </button>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs font-mono font-bold uppercase tracking-wider">Degree</label>
          <span className="font-mono text-lg font-bold bg-[#E5FF00] px-3 py-0.5 border-2 border-black">{degree}</span>
        </div>
        <input
          type="range" min={1} max={10} step={1} value={degree}
          onChange={(e) => setDegree(Number(e.target.value))}
          className="w-full h-2 appearance-none cursor-pointer border-2 border-black bg-white"
          style={{ background: `linear-gradient(to right, #E5FF00 0%, #E5FF00 ${((degree - 1) / 9) * 100}%, #fff ${((degree - 1) / 9) * 100}%, #fff 100%)` }}
        />
        <div className="flex justify-between font-mono text-[10px] text-gray-400 mt-0.5">
          <span>1</span><span>10</span>
        </div>
      </div>

      <div className="border-2 border-black bg-white overflow-hidden">
        <svg ref={svgRef} viewBox={`0 0 ${VB_W} ${VB_H}`} className="w-full h-auto" onClick={handlePlotClick}>
          <line x1={PAD.left} y1={VB_H - PAD.bottom} x2={VB_W - PAD.right} y2={VB_H - PAD.bottom} stroke="black" strokeWidth="2" />
          <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={VB_H - PAD.bottom} stroke="black" strokeWidth="2" />

          {curvePoints && (
            <polyline points={curvePoints} fill="none" stroke="#E53935" strokeWidth="3" />
          )}

          {VAL_DATA.map((p, i) => (
            <polygon key={`v${i}`} points={`${xS(p.x)},${yS(p.y) - 5} ${xS(p.x) - 5},${yS(p.y) + 5} ${xS(p.x) + 5},${yS(p.y) + 5}`} fill="none" stroke="black" strokeWidth="2" />
          ))}

          {data.map((p, i) => (
            <circle key={`t${i}`} cx={xS(p.x)} cy={yS(p.y)} r={5} fill="black" stroke="black" strokeWidth="2" />
          ))}
        </svg>
      </div>

      <div className="mt-1 flex justify-center gap-4 font-mono text-[10px]">
        <span>● Training data</span>
        <span>△ Validation data</span>
        <span className="text-[#E53935]">— Fitted curve</span>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="border-2 border-black bg-white p-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Equation</div>
          <div className="font-mono text-xs break-all">
            <InlineMath math={`y = ${equationStr || "0"}`} />
          </div>
        </div>
        <div className="border-2 border-black bg-white p-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Training MSE</div>
          <div className="font-mono text-lg font-bold">{trainMSE.toFixed(4)}</div>
        </div>
        <div className="border-2 border-black bg-white p-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Validation MSE</div>
          <div className="font-mono text-lg font-bold">{valMSE.toFixed(4)}</div>
        </div>
      </div>

      <div className="mt-3 text-center">
        <span className={`inline-block border-2 border-black px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider ${fitColor}`}>
          {fitLabel}
        </span>
      </div>

      <div className="mt-2 text-center font-mono text-[10px] text-gray-500">
        Points: {data.length} | Degree: {degree} {data.length < degree + 1 && " (need more data for this degree)"}
      </div>
    </div>
  );
}
