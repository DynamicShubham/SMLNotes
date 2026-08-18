"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { polynomialRegression, predict } from "@/lib/ml/regression";
import { computeMSE } from "@/lib/ml/metrics";
import type { DataPoint } from "@/lib/ml/types";

const trainData: DataPoint[] = [
  { x: 1, y: 3 },
  { x: 2, y: 5 },
  { x: 3, y: 6.5 },
  { x: 4, y: 8 },
  { x: 5, y: 9 },
  { x: 6, y: 9.5 },
  { x: 7, y: 10 },
  { x: 8, y: 9.5 },
  { x: 9, y: 8.5 },
  { x: 10, y: 7 },
  { x: 11, y: 5.5 },
  { x: 12, y: 4 },
  { x: 13, y: 3 },
  { x: 14, y: 2.5 },
  { x: 15, y: 2.5 },
];

const valData: DataPoint[] = [
  { x: 1.5, y: 4 },
  { x: 3.5, y: 7 },
  { x: 5.5, y: 9.5 },
  { x: 7.5, y: 9.8 },
  { x: 9.5, y: 8 },
  { x: 11.5, y: 4.5 },
  { x: 13.5, y: 2.8 },
];

const PLOT = { width: 480, height: 320, padX: 50, padY: 30 };
const xMin = 0;
const xMax = 16;
const yMin = 0;
const yMax = 12;

function toSvgX(x: number) {
  return PLOT.padX + ((x - xMin) / (xMax - xMin)) * (PLOT.width - PLOT.padX - 10);
}
function toSvgY(y: number) {
  return PLOT.padY + ((yMax - y) / (yMax - yMin)) * (PLOT.height - PLOT.padY - 10);
}

function getRegime(complexity: number): "underfit" | "good" | "overfit" {
  if (complexity <= 3) return "underfit";
  if (complexity <= 6) return "good";
  return "overfit";
}

const regimeConfig = {
  underfit: {
    label: "UNDERFIT",
    color: "bg-red-100 border-red-600",
    text: "text-red-800",
    desc: "High bias, low variance. Model is too simple.",
  },
  good: {
    label: "GOOD FIT",
    color: "bg-green-100 border-green-600",
    text: "text-green-800",
    desc: "Balanced. Good generalization.",
  },
  overfit: {
    label: "OVERFIT",
    color: "bg-orange-100 border-orange-600",
    text: "text-orange-800",
    desc: "Low bias, high variance. Model memorizes noise.",
  },
};

function MetricBox({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`
        border-2 border-black px-3 py-2 text-center
        ${highlight ? "bg-[var(--accent)] shadow-[3px_3px_0_black]" : "bg-white shadow-[2px_2px_0_black]"}
      `}
    >
      <div className="font-heading text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-gray-500">
        {label}
      </div>
      <div className="font-mono text-sm sm:text-lg font-bold mt-0.5">
        {value}
      </div>
    </div>
  );
}

export default function BiasVarianceLab() {
  const [complexity, setComplexity] = useState(4);

  const computed = useMemo(() => {
    const degree = Math.max(1, complexity);
    let coeffs: number[];
    try {
      const result = polynomialRegression(trainData, degree);
      coeffs = result.coefficients;
    } catch {
      coeffs = [trainData.reduce((s, p) => s + p.y, 0) / trainData.length];
    }

    const curvePoints: { x: number; y: number }[] = [];
    for (let x = xMin; x <= xMax; x += 0.2) {
      curvePoints.push({ x, y: predict(x, coeffs) });
    }

    const trainPred = trainData.map((p) => predict(p.x, coeffs));
    const valPred = valData.map((p) => predict(p.x, coeffs));

    const trainY = trainData.map((p) => p.y);
    const valY = valData.map((p) => p.y);

    const trainMSE = computeMSE(trainY, trainPred);
    const valMSE = computeMSE(valY, valPred);

    const meanTrainY = trainY.reduce((s, v) => s + v, 0) / trainY.length;
    const bias2 = trainPred.reduce((s, pred) => {
      const avgPred = pred;
      const diff = avgPred - meanTrainY;
      return s + diff * diff;
    }, 0) / trainPred.length;

    const approxVariance = Math.max(0, valMSE - trainMSE - 0.5);

    return { coeffs, curvePoints, trainMSE, valMSE, bias2, approxVariance };
  }, [complexity]);

  const regime = getRegime(complexity);
  const rc = regimeConfig[regime];

  const curvePath = computed.curvePoints
    .map((p, i) => {
      const sx = toSvgX(p.x);
      const sy = toSvgY(p.y);
      if (sx < PLOT.padX || sx > PLOT.width - 10) return "";
      if (sy < 0 || sy > PLOT.height) return "";
      return `${i === 0 ? "M" : "L"} ${sx} ${sy}`;
    })
    .filter(Boolean)
    .join(" ");

  return (
    <div className="w-full border-2 border-black bg-[var(--bg)] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <h3 className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-4">
        Bias-Variance Trade-off Lab
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left panel: controls + plot */}
        <div className="lg:col-span-2 space-y-4">
          {/* Slider */}
          <div className="border-2 border-black p-3 sm:p-4 bg-white shadow-[4px_4px_0_black]">
            <div className="flex items-center justify-between mb-2">
              <label className="font-heading text-xs sm:text-sm font-bold tracking-wider uppercase">
                Model Complexity
              </label>
              <span className="font-mono text-base sm:text-lg font-bold border-2 border-black px-2 py-0.5 bg-[var(--accent)]">
                {complexity}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={complexity}
              onChange={(e) => setComplexity(Number(e.target.value))}
              className="w-full h-2 bg-black appearance-none cursor-pointer accent-black"
            />
            <div className="flex justify-between mt-1">
              <span className="font-mono text-[9px] text-gray-400">1 (simple)</span>
              <span className="font-mono text-[9px] text-gray-400">10 (complex)</span>
            </div>
          </div>

          {/* Plot */}
          <div className="border-2 border-black bg-white shadow-[4px_4px_0_black] overflow-hidden">
            <svg viewBox={`0 0 ${PLOT.width} ${PLOT.height}`} className="w-full">
              {/* Grid lines */}
              {[2, 4, 6, 8, 10].map((v) => (
                <g key={v}>
                  <line
                    x1={toSvgX(v)} y1={toSvgY(0)}
                    x2={toSvgX(v)} y2={toSvgY(yMax)}
                    stroke="black" strokeOpacity={0.06} strokeWidth={0.5}
                  />
                  <line
                    x1={toSvgX(0)} y1={toSvgY(v)}
                    x2={toSvgX(xMax)} y2={toSvgY(v)}
                    stroke="black" strokeOpacity={0.06} strokeWidth={0.5}
                  />
                  <text x={toSvgX(v)} y={toSvgY(0) + 14} textAnchor="middle" fontSize={9} fontFamily="var(--font-mono)" fill="#888">
                    {v}
                  </text>
                  <text x={toSvgX(0) - 8} y={toSvgY(v) + 3} textAnchor="end" fontSize={9} fontFamily="var(--font-mono)" fill="#888">
                    {v}
                  </text>
                </g>
              ))}

              {/* Axes */}
              <line x1={toSvgX(0)} y1={toSvgY(0)} x2={toSvgX(xMax)} y2={toSvgY(0)} stroke="black" strokeWidth={1.5} />
              <line x1={toSvgX(0)} y1={toSvgY(0)} x2={toSvgX(0)} y2={toSvgY(yMax)} stroke="black" strokeWidth={1.5} />

              {/* Residual lines (train) */}
              {trainData.map((p, i) => {
                const predY = predict(p.x, computed.coeffs);
                const svgX = toSvgX(p.x);
                const svgYActual = toSvgY(p.y);
                const svgYPred = toSvgY(predY);
                if (Math.abs(svgYActual - svgYPred) < 2) return null;
                return (
                  <line
                    key={`res-${i}`}
                    x1={svgX} y1={svgYActual}
                    x2={svgX} y2={svgYPred}
                    stroke="#EF4444" strokeWidth={1} strokeOpacity={0.4}
                  />
                );
              })}

              {/* Fitted curve */}
              <motion.path
                d={curvePath}
                fill="none"
                stroke="black"
                strokeWidth={2.5}
                initial={false}
                animate={{ d: curvePath }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />

              {/* Training points */}
              {trainData.map((p, i) => (
                <circle
                  key={`train-${i}`}
                  cx={toSvgX(p.x)}
                  cy={toSvgY(p.y)}
                  r={4}
                  fill="#3B82F6"
                  stroke="black"
                  strokeWidth={1.5}
                />
              ))}

              {/* Validation points */}
              {valData.map((p, i) => (
                <circle
                  key={`val-${i}`}
                  cx={toSvgX(p.x)}
                  cy={toSvgY(p.y)}
                  r={4}
                  fill="#EF4444"
                  stroke="black"
                  strokeWidth={1.5}
                />
              ))}

              {/* Legend */}
              <circle cx={PLOT.width - 120} cy={20} r={4} fill="#3B82F6" stroke="black" strokeWidth={1} />
              <text x={PLOT.width - 112} y={23.5} fontSize={9} fontFamily="var(--font-mono)">Training</text>
              <circle cx={PLOT.width - 120} cy={34} r={4} fill="#EF4444" stroke="black" strokeWidth={1} />
              <text x={PLOT.width - 112} y={37.5} fontSize={9} fontFamily="var(--font-mono)">Validation</text>
              <line x1={PLOT.width - 125} y1={50} x2={PLOT.width - 110} y2={50} stroke="black" strokeWidth={2} />
              <text x={PLOT.width - 107} y={53.5} fontSize={9} fontFamily="var(--font-mono)">Model fit</text>
              <line x1={PLOT.width - 125} y1={62} x2={PLOT.width - 110} y2={62} stroke="#EF4444" strokeWidth={1} strokeOpacity={0.5} />
              <text x={PLOT.width - 107} y={65.5} fontSize={9} fontFamily="var(--font-mono)">Residuals</text>
            </svg>
          </div>

          {/* Regime indicator */}
          <motion.div
            key={regime}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`
              border-2 px-4 py-3 shadow-[4px_4px_0_black]
              ${rc.color}
            `}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className={`font-heading text-sm sm:text-base font-bold tracking-wider uppercase ${rc.text}`}>
                {rc.label}
              </span>
              <span className="font-mono text-[10px] text-gray-500">
                (complexity {complexity <= 3 ? "1–3" : complexity <= 6 ? "4–6" : "7–10"})
              </span>
            </div>
            <p className="font-body text-xs sm:text-sm text-gray-700">{rc.desc}</p>
          </motion.div>
        </div>

        {/* Right panel: metrics */}
        <div className="space-y-4">
          <div className="border-2 border-black p-3 sm:p-4 bg-white shadow-[4px_4px_0_black]">
            <h4 className="font-heading text-xs sm:text-sm font-bold tracking-wider uppercase mb-3 text-center">
              Error Metrics
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <MetricBox
                label="Training MSE"
                value={computed.trainMSE.toFixed(3)}
                highlight={regime === "overfit"}
              />
              <MetricBox
                label="Validation MSE"
                value={computed.valMSE.toFixed(3)}
                highlight={regime === "underfit"}
              />
              <MetricBox
                label="Bias² (approx)"
                value={computed.bias2.toFixed(3)}
                highlight={regime === "underfit"}
              />
              <MetricBox
                label="Variance (approx)"
                value={Math.max(0, computed.approxVariance).toFixed(3)}
                highlight={regime === "overfit"}
              />
            </div>
          </div>

          {/* Formula */}
          <div className="border-2 border-black p-3 bg-gray-50 shadow-[2px_2px_0_black] text-center">
            <div className="font-heading text-[10px] sm:text-xs font-bold tracking-wider uppercase text-gray-500 mb-1">
              Decomposition
            </div>
            <div className="font-mono text-xs sm:text-sm font-bold">
              Total Error ≈ Bias² + Variance + σ²
            </div>
          </div>

          {/* Polynomial degree */}
          <div className="border-2 border-black p-3 bg-white shadow-[2px_2px_0_black] text-center">
            <div className="font-heading text-[10px] sm:text-xs font-bold tracking-wider uppercase text-gray-500 mb-1">
              Polynomial Degree
            </div>
            <div className="font-mono text-lg sm:text-2xl font-bold">
              {Math.max(1, complexity)}
            </div>
          </div>

          {/* Key insight */}
          <div className="border-2 border-black p-3 bg-[var(--accent)] shadow-[4px_4px_0_black]">
            <div className="font-heading text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-1">
              Key Insight
            </div>
            <p className="font-body text-[10px] sm:text-xs">
              {regime === "underfit" &&
                "The model is too simple to capture the underlying quadratic pattern. Both training and validation errors are high. Increase complexity."}
              {regime === "good" &&
                "The model captures the true pattern without fitting noise. Training and validation errors are both reasonably low and close together."}
              {regime === "overfit" &&
                "The model fits training data very well but validation error is much higher — it has memorized noise. Reduce complexity or add regularization."}
            </p>
          </div>

          {/* Reference boxes */}
          <div className="space-y-1.5">
            {(["underfit", "good", "overfit"] as const).map((r) => (
              <div
                key={r}
                className={`
                  border px-2 py-1.5 text-[10px] sm:text-xs font-mono transition-opacity
                  ${r === regime ? "opacity-100 border-black" : "opacity-40 border-gray-300"}
                `}
              >
                <span className="font-bold">{regimeConfig[r].label}:</span>{" "}
                {regimeConfig[r].desc}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
