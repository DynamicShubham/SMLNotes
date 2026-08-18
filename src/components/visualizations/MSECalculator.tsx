"use client";

import { useState, useMemo, useCallback } from "react";
import { motion } from "motion/react";
import { RotateCcw, Plus, Trash2 } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";

interface Row {
  actual: number;
  predicted: number;
}

const DEFAULT_ROWS: Row[] = [
  { actual: 10, predicted: 12 },
  { actual: 20, predicted: 18 },
  { actual: 30, predicted: 31 },
  { actual: 25, predicted: 28 },
  { actual: 35, predicted: 32 },
];

export default function MSECalculator() {
  const [rows, setRows] = useState<Row[]>(DEFAULT_ROWS);

  const computed = useMemo(() => {
    return rows.map((r) => {
      const error = r.actual - r.predicted;
      const errorSq = error * error;
      return { ...r, error, errorSq };
    });
  }, [rows]);

  const sumError = useMemo(() => computed.reduce((s, r) => s + r.error, 0), [computed]);
  const sumErrorSq = useMemo(() => computed.reduce((s, r) => s + r.errorSq, 0), [computed]);
  const mse = rows.length > 0 ? sumErrorSq / rows.length : 0;
  const maxErrorSq = useMemo(() => Math.max(...computed.map((r) => r.errorSq), 1), [computed]);

  const updatePredicted = useCallback((idx: number, val: number) => {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, predicted: val } : r)));
  }, []);

  const addRow = () => setRows((prev) => [...prev, { actual: 0, predicted: 0 }]);
  const removeRow = (idx: number) => setRows((prev) => prev.filter((_, i) => i !== idx));
  const reset = () => setRows(DEFAULT_ROWS);

  return (
    <div className="w-full border-[3px] border-black bg-[#F2F0EA] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <motion.h3
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-4"
      >
        MSE Calculator
      </motion.h3>

      <div className="flex flex-wrap gap-2 justify-center mb-4">
        <button
          onClick={reset}
          className="flex items-center gap-1 border-2 border-black px-3 py-1.5 font-mono text-xs font-bold uppercase bg-white hover:bg-gray-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        >
          <RotateCcw size={14} /> Reset
        </button>
        <button
          onClick={addRow}
          className="flex items-center gap-1 border-2 border-black px-3 py-1.5 font-mono text-xs font-bold uppercase bg-[#E5FF00] hover:bg-[#d4ee00] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        >
          <Plus size={14} /> Add Row
        </button>
      </div>

      <div className="border-2 border-black bg-white overflow-x-auto">
        <table className="w-full border-collapse min-w-[500px]">
          <thead>
            <tr className="border-b-2 border-black bg-gray-50">
              <th className="px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-left border-r border-black/10">#</th>
              <th className="px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-left border-r border-black/10">Actual (y)</th>
              <th className="px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-left border-r border-black/10">Predicted (ŷ)</th>
              <th className="px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-left border-r border-black/10">Error</th>
              <th className="px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-left border-r border-black/10">Error²</th>
              <th className="px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-left w-16">Act</th>
            </tr>
          </thead>
          <tbody>
            {computed.map((r, i) => (
              <tr key={i} className="border-b border-black/10 hover:bg-gray-50/50">
                <td className="px-3 py-1.5 font-mono text-xs font-bold">{i + 1}</td>
                <td className="px-3 py-1.5 font-mono text-xs">{r.actual}</td>
                <td className="px-3 py-1.5">
                  <input
                    type="number"
                    value={r.predicted}
                    onChange={(e) => updatePredicted(i, Number(e.target.value))}
                    className="w-20 font-mono text-xs border border-black px-1 py-0.5 bg-white focus:bg-[#E5FF00] outline-none"
                  />
                </td>
                <td className="px-3 py-1.5 font-mono text-xs">
                  <span className={r.error > 0 ? "text-green-600" : r.error < 0 ? "text-red-600" : ""}>
                    {r.error >= 0 ? "+" : ""}{r.error.toFixed(2)}
                  </span>
                </td>
                <td className="px-3 py-1.5 font-mono text-xs relative">
                  <span className="relative z-10">{r.errorSq.toFixed(2)}</span>
                  <div
                    className="absolute top-0 left-0 h-full bg-black/10"
                    style={{ width: `${(r.errorSq / maxErrorSq) * 100}%` }}
                  />
                </td>
                <td className="px-3 py-1.5">
                  <button onClick={() => removeRow(i)} className="text-red-400 hover:text-red-600 transition-colors">
                    <Trash2 size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-black font-bold bg-gray-50">
              <td colSpan={3} className="px-3 py-2 font-mono text-xs uppercase">Sum</td>
              <td className="px-3 py-2 font-mono text-xs">{sumError.toFixed(2)}</td>
              <td className="px-3 py-2 font-mono text-xs">{sumErrorSq.toFixed(2)}</td>
              <td />
            </tr>
            <tr className="border-t border-black/10 bg-gray-50">
              <td colSpan={3} className="px-3 py-2 font-mono text-xs uppercase">Count (n)</td>
              <td colSpan={2} className="px-3 py-2 font-mono text-xs">{rows.length}</td>
              <td />
            </tr>
            <tr className="border-t-2 border-black bg-gray-100">
              <td colSpan={3} className="px-3 py-2 font-mono text-xs uppercase">MSE = Σ(y-ŷ)²/n</td>
              <td colSpan={2} className="px-3 py-2 font-mono text-sm font-bold">{mse.toFixed(4)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="mt-4 flex flex-col items-center gap-3">
        <div className="border-2 border-black bg-[#E5FF00] px-6 py-3 text-center">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider mb-1">Mean Squared Error</div>
          <div className="font-mono text-3xl font-bold">{mse.toFixed(4)}</div>
        </div>
        <div className="font-mono text-xs text-center">
          <InlineMath math={`MSE = \\frac{1}{n}\\sum_{i=1}^{n}(y_i - \\hat{y}_i)^2 = \\frac{${sumErrorSq.toFixed(2)}}{${rows.length}} = ${mse.toFixed(4)}`} />
        </div>
      </div>
    </div>
  );
}
