"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";

const PRESETS = [
  { mse: 4.4, label: "Example 1", desc: "Small prediction errors" },
  { mse: 25, label: "Example 2", desc: "Moderate errors" },
  { mse: 25000000, label: "Example 3", desc: "Large dollar errors" },
];

function formatNum(n: number): string {
  if (n >= 1e9) return (n / 1e9).toFixed(1) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e4) return n.toLocaleString();
  return n % 1 === 0 ? n.toString() : n.toFixed(2);
}

export default function RMSEVisualization() {
  const [mse, setMse] = useState(4.4);

  const rmse = useMemo(() => Math.sqrt(mse), [mse]);

  const numberLineMax = useMemo(() => {
    if (rmse <= 10) return 10;
    if (rmse <= 100) return 100;
    if (rmse <= 1000) return 1000;
    if (rmse <= 10000) return 10000;
    return Math.ceil(rmse / 1000) * 1000;
  }, [rmse]);

  const barPct = useMemo(() => Math.min((rmse / numberLineMax) * 100, 100), [rmse, numberLineMax]);

  const exampleUnits = useMemo(() => {
    if (mse === 25000000) return { unit: "$", val: "$5,000", note: "If predicting salary in dollars" };
    if (mse === 25) return { unit: "", val: "$5K", note: "If predicting salary in $K" };
    return { unit: "$K", val: "~$2.10K", note: "If predicting salary in $K" };
  }, [mse]);

  return (
    <div className="w-full border-[3px] border-black bg-[#F2F0EA] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <motion.h3
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-4"
      >
        RMSE = √MSE
      </motion.h3>

      <div className="flex flex-wrap gap-2 justify-center mb-6">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => setMse(p.mse)}
            className={`border-2 border-black px-3 py-1.5 font-mono text-xs font-bold uppercase transition-all ${
              mse === p.mse ? "bg-[#E5FF00]" : "bg-white hover:bg-gray-100"
            }`}
          >
            {p.label}
            <span className="block font-normal text-[10px] normal-case">{formatNum(p.mse)}</span>
          </button>
        ))}
      </div>

      <div className="border-2 border-black bg-white p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-mono font-bold uppercase tracking-wider">MSE Value</label>
        </div>
        <input
          type="number"
          value={mse}
          min={0}
          step={0.1}
          onChange={(e) => setMse(Math.max(0, Number(e.target.value)))}
          className="w-full font-mono text-xl font-bold border-2 border-black px-3 py-2 bg-white focus:bg-[#E5FF00] outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-6">
        <motion.div
          key={`mse-${mse}`}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="border-[3px] border-black bg-white px-6 py-4 text-center shadow-[4px_4px_0_black] min-w-[160px]"
        >
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider mb-1">MSE</div>
          <div className="font-mono text-2xl sm:text-3xl font-bold">{formatNum(mse)}</div>
        </motion.div>

        <div className="flex flex-col items-center gap-1">
          <ArrowRight size={28} className="rotate-90 sm:rotate-0" />
          <div className="font-mono text-xl font-bold">√</div>
        </div>

        <motion.div
          key={`rmse-${rmse}`}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="border-[3px] border-black bg-[#E5FF00] px-6 py-4 text-center shadow-[4px_4px_0_black] min-w-[160px]"
        >
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider mb-1">RMSE</div>
          <div className="font-mono text-2xl sm:text-3xl font-bold">{formatNum(rmse)}</div>
        </motion.div>
      </div>

      <div className="border-2 border-black bg-white p-4 mb-4">
        <div className="font-mono text-xs font-bold uppercase tracking-wider mb-3">Average Error Distance</div>
        <div className="w-full h-6 border-2 border-black bg-white relative overflow-hidden">
          <motion.div
            className="h-full bg-[#E5FF00]"
            animate={{ width: `${barPct}%` }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
          />
          <div className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold">
            {formatNum(rmse)}
          </div>
        </div>
        <div className="flex justify-between font-mono text-[10px] mt-1">
          <span>0</span>
          <span>{formatNum(numberLineMax)}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="border-2 border-black bg-white p-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Units</div>
          <div className="font-mono text-xs">
            RMSE is in the same units as the target variable.
          </div>
        </div>
        <div className="border-2 border-black bg-white p-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Interpretation</div>
          <div className="font-mono text-xs">
            If predicting salary in $K, RMSE of {formatNum(rmse)} means predictions are off by ~{exampleUnits.val} on average.
          </div>
        </div>
      </div>

      <div className="mt-4 text-center">
        <InlineMath math={`RMSE = \\sqrt{MSE} = \\sqrt{${formatNum(mse)}} = ${formatNum(rmse)}`} />
      </div>
    </div>
  );
}
