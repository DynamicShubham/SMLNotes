"use client";

import { useState, useRef, useCallback, useMemo } from "react";
import { motion } from "motion/react";
import { RotateCcw, Play, Trash2 } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import { simpleLinearRegression, predict, computeResiduals } from "@/lib/ml/regression";
import { computeAllFromData } from "@/lib/ml/metrics";
import type { DataPoint } from "@/lib/ml/types";

const DEFAULT_DATA: DataPoint[] = [
  { x: 1, y: 30 }, { x: 2, y: 35 }, { x: 3, y: 42 }, { x: 4, y: 48 },
  { x: 5, y: 55 }, { x: 6, y: 58 }, { x: 7, y: 65 }, { x: 8, y: 72 },
  { x: 9, y: 78 }, { x: 10, y: 85 },
];

const VIEWBOX_W = 600;
const VIEWBOX_H = 400;
const PADDING = { top: 20, right: 20, bottom: 50, left: 60 };
const PLOT_W = VIEWBOX_W - PADDING.left - PADDING.right;
const PLOT_H = VIEWBOX_H - PADDING.top - PADDING.bottom;
const POINT_R = 6;

function scaleData(data: DataPoint[]) {
  if (data.length === 0) return { xScale: () => 0, yScale: () => 0, xMin: 0, xMax: 1, yMin: 0, yMax: 1 };
  const xs = data.map((p) => p.x);
  const ys = data.map((p) => p.y);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const yMin = Math.min(...ys);
  const yMax = Math.max(...ys);
  const xPad = (xMax - xMin) * 0.1 || 1;
  const yPad = (yMax - yMin) * 0.1 || 1;
  const xLo = xMin - xPad;
  const xHi = xMax + xPad;
  const yLo = yMin - yPad;
  const yHi = yMax + yPad;
  const xScale = (v: number) => PADDING.left + ((v - xLo) / (xHi - xLo)) * PLOT_W;
  const yScale = (v: number) => PADDING.top + PLOT_H - ((v - yLo) / (yHi - yLo)) * PLOT_H;
  return { xScale, yScale, xMin: xLo, xMax: xHi, yMin: yLo, yMax: yHi };
}

function unscaleX(svgX: number, xMin: number, xMax: number): number {
  return xMin + ((svgX - PADDING.left) / PLOT_W) * (xMax - xMin);
}

function unscaleY(svgY: number, yMin: number, yMax: number): number {
  return yMin + ((PADDING.top + PLOT_H - svgY) / PLOT_H) * (yMax - yMin);
}

interface MetricRowProps {
  label: string;
  latex: string;
  value: number | string;
}

function MetricRow({ label, latex, value }: MetricRowProps) {
  return (
    <div className="flex items-center justify-between py-1 border-b border-black/10">
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs font-bold uppercase">{label}</span>
        <InlineMath math={latex} />
      </div>
      <span className="font-mono text-sm font-bold">{typeof value === "number" ? value.toFixed(4) : value}</span>
    </div>
  );
}

export default function LinearRegressionPlayground() {
  const [data, setData] = useState<DataPoint[]>(DEFAULT_DATA);
  const [trained, setTrained] = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const { xScale, yScale, xMin, xMax, yMin, yMax } = useMemo(() => scaleData(data), [data]);

  const result = useMemo(() => {
    if (data.length < 2) return null;
    return simpleLinearRegression(data);
  }, [data]);

  const fullCoeffs = useMemo(() => {
    if (!result) return null;
    return [result.intercept, ...result.coefficients];
  }, [result]);

  const metrics = useMemo(() => {
    if (!fullCoeffs || data.length < 2) return null;
    return computeAllFromData(data, fullCoeffs);
  }, [data, fullCoeffs]);

  const residuals = useMemo(() => {
    if (!fullCoeffs) return [];
    return computeResiduals(data, fullCoeffs);
  }, [data, fullCoeffs]);

  const getSVGPoint = useCallback(
    (e: React.MouseEvent | MouseEvent): { sx: number; sy: number } | null => {
      if (!svgRef.current) return null;
      const rect = svgRef.current.getBoundingClientRect();
      const scaleX = VIEWBOX_W / rect.width;
      const scaleY = VIEWBOX_H / rect.height;
      return {
        sx: (e.clientX - rect.left) * scaleX,
        sy: (e.clientY - rect.top) * scaleY,
      };
    },
    []
  );

  const handleMouseDown = useCallback(
    (idx: number) => (e: React.MouseEvent) => {
      e.preventDefault();
      setDragIdx(idx);
    },
    []
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (dragIdx === null) return;
      const pt = getSVGPoint(e);
      if (!pt) return;
      const newX = Math.round(unscaleX(pt.sx, xMin, xMax) * 10) / 10;
      const newY = Math.round(unscaleY(pt.sy, yMin, yMax) * 10) / 10;
      setData((prev) => prev.map((p, i) => (i === dragIdx ? { x: newX, y: newY } : p)));
    },
    [dragIdx, getSVGPoint, xMin, xMax, yMin, yMax]
  );

  const handleMouseUp = useCallback(() => setDragIdx(null), []);

  const handlePlotClick = useCallback(
    (e: React.MouseEvent) => {
      if (dragIdx !== null) return;
      const target = e.target as SVGElement;
      if (target.tagName === "circle") return;
      const pt = getSVGPoint(e);
      if (!pt) return;
      const newX = Math.round(unscaleX(pt.sx, xMin, xMax) * 10) / 10;
      const newY = Math.round(unscaleY(pt.sy, yMin, yMax) * 10) / 10;
      setData((prev) => [...prev, { x: newX, y: newY }]);
    },
    [dragIdx, getSVGPoint, xMin, xMax, yMin, yMax]
  );

  const handleDoubleClick = useCallback(
    (idx: number) => (e: React.MouseEvent) => {
      e.preventDefault();
      setData((prev) => prev.filter((_, i) => i !== idx));
    },
    []
  );

  const handleContext = useCallback(
    (idx: number) => (e: React.MouseEvent) => {
      e.preventDefault();
      setData((prev) => prev.filter((_, i) => i !== idx));
    },
    []
  );

  const reset = () => {
    setData(DEFAULT_DATA);
    setTrained(false);
  };

  const lineY1 = trained && fullCoeffs ? predict(xMin, fullCoeffs) : 0;
  const lineY2 = trained && fullCoeffs ? predict(xMax, fullCoeffs) : 0;

  return (
    <div className="w-full border-[3px] border-black bg-[#F2F0EA] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <motion.h3
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-4"
      >
        Linear Regression Playground
      </motion.h3>

      <div className="flex flex-wrap gap-2 justify-center mb-4">
        <button
          onClick={reset}
          className="flex items-center gap-1 border-2 border-black px-3 py-1.5 font-mono text-xs font-bold uppercase bg-white hover:bg-gray-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        >
          <RotateCcw size={14} /> Reset
        </button>
        <button
          onClick={() => setTrained(true)}
          className="flex items-center gap-1 border-2 border-black px-3 py-1.5 font-mono text-xs font-bold uppercase bg-[#E5FF00] hover:bg-[#d4ee00] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        >
          <Play size={14} /> Train Model
        </button>
      </div>

      <div className="border-2 border-black bg-white overflow-hidden">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
          className="w-full h-auto cursor-crosshair"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClick={handlePlotClick}
        >
          <line x1={PADDING.left} y1={VIEWBOX_H - PADDING.bottom} x2={VIEWBOX_W - PADDING.right} y2={VIEWBOX_H - PADDING.bottom} stroke="black" strokeWidth="2" />
          <line x1={PADDING.left} y1={PADDING.top} x2={PADDING.left} y2={VIEWBOX_H - PADDING.bottom} stroke="black" strokeWidth="2" />

          <text x={VIEWBOX_W / 2} y={VIEWBOX_H - 4} textAnchor="middle" className="fill-black font-mono text-[11px] font-bold uppercase">
            Years of Experience
          </text>
          <text x={12} y={VIEWBOX_H / 2} textAnchor="middle" transform={`rotate(-90, 12, ${VIEWBOX_H / 2})`} className="fill-black font-mono text-[11px] font-bold uppercase">
            Salary ($K)
          </text>

          {trained && fullCoeffs && data.length >= 2 && (
            <>
              {data.map((p, i) => {
                const predY = predict(p.x, fullCoeffs);
                return (
                  <line
                    key={`res-${i}`}
                    x1={xScale(p.x)}
                    y1={yScale(p.y)}
                    x2={xScale(p.x)}
                    y2={yScale(predY)}
                    stroke="black"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                    opacity={0.5}
                  />
                );
              })}
              <line
                x1={xScale(xMin)}
                y1={yScale(lineY1)}
                x2={xScale(xMax)}
                y2={yScale(lineY2)}
                stroke="#E53935"
                strokeWidth="3"
              />
            </>
          )}

          {data.map((p, i) => (
            <circle
              key={i}
              cx={xScale(p.x)}
              cy={yScale(p.y)}
              r={POINT_R}
              fill="black"
              stroke="black"
              strokeWidth="2"
              className="cursor-grab active:cursor-grabbing"
              onMouseDown={handleMouseDown(i)}
              onDoubleClick={handleDoubleClick(i)}
              onContextMenu={handleContext(i)}
            />
          ))}
        </svg>
      </div>

      <div className="mt-2 text-center font-mono text-[10px] text-gray-500">
        Click to add • Drag to move • Double-click or right-click to delete
      </div>

      {result && metrics && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 border-2 border-black bg-white p-4"
        >
          <div className="font-mono text-xs font-bold uppercase mb-2 tracking-wider">Metrics</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1">
            <MetricRow label="β₀" latex="\beta_0" value={result.intercept} />
            <MetricRow label="β₁" latex="\beta_1" value={result.coefficients[0]} />
            <MetricRow label="SSE" latex="SSE" value={metrics.sse} />
            <MetricRow label="MSE" latex="MSE" value={metrics.mse} />
            <MetricRow label="RMSE" latex="RMSE" value={metrics.rmse} />
            <MetricRow label="R²" latex="R^2" value={metrics.r2} />
          </div>
        </motion.div>
      )}
    </div>
  );
}
