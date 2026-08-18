"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";

const CURRENT_YEAR = new Date().getFullYear();

function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

function getBMIColor(bmi: number): string {
  if (bmi < 18.5) return "bg-blue-200";
  if (bmi < 25) return "bg-green-200";
  if (bmi < 30) return "bg-yellow-200";
  return "bg-red-200";
}

export default function FeatureEngineeringDemo() {
  const [birthYear, setBirthYear] = useState(1990);
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const [rawPrice, setRawPrice] = useState(10000);

  const age = CURRENT_YEAR - birthYear;

  const bmi = useMemo(() => {
    const heightM = height / 100;
    return weight / (heightM * heightM);
  }, [weight, height]);

  const logPrice = useMemo(() => Math.log(rawPrice), [rawPrice]);

  const pricePoints = useMemo(() => {
    const points: { raw: number; log: number }[] = [];
    for (let i = 100; i <= 1000000; i += 5000) {
      points.push({ raw: i, log: Math.log(i) });
    }
    return points;
  }, []);

  const maxLog = Math.log(1000000);
  const chartH = 120;
  const chartW = 280;

  return (
    <div className="border-[3px] border-black bg-[#F2F0EA] p-6">
      <h2 className="text-2xl font-bold font-mono mb-2">Feature Engineering</h2>
      <p className="text-sm text-gray-600 mb-6">
        Transform raw data into features that better represent the underlying problem.
      </p>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        {/* DOB → Age */}
        <div className="border-[3px] border-black p-4 bg-white shadow-[4px_4px_0_black]">
          <div className="font-mono text-xs font-bold bg-[#E5FF00] border-2 border-black px-2 py-1 mb-3 inline-block">
            FEATURE ENGINEERING: Date → Numeric
          </div>
          <h3 className="font-bold mb-2">DOB → AGE</h3>
          <label className="block text-xs font-mono mb-1">Birth Year:</label>
          <select
            value={birthYear}
            onChange={(e) => setBirthYear(Number(e.target.value))}
            className="w-full border-2 border-black p-2 font-mono text-sm bg-[#F2F0EA] mb-3"
          >
            {Array.from({ length: 50 }, (_, i) => CURRENT_YEAR - 10 - i).map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
          <div className="font-mono text-xs text-gray-600 mb-1">
            Age = {CURRENT_YEAR} − {birthYear}
          </div>
          <motion.div
            className="text-3xl font-mono font-bold border-2 border-black bg-[#E5FF00] px-3 py-2 text-center shadow-[2px_2px_0_black]"
            key={age}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            {age} years
          </motion.div>
        </div>

        {/* Weight + Height → BMI */}
        <div className="border-[3px] border-black p-4 bg-white shadow-[4px_4px_0_black]">
          <div className="font-mono text-xs font-bold bg-[#E5FF00] border-2 border-black px-2 py-1 mb-3 inline-block">
            FEATURE ENGINEERING: Interaction Feature
          </div>
          <h3 className="font-bold mb-2">WEIGHT + HEIGHT → BMI</h3>

          <label className="block text-xs font-mono mb-1">
            Weight: <span className="font-bold">{weight} kg</span>
          </label>
          <input
            type="range"
            min={40}
            max={150}
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="w-full h-2 bg-black appearance-none cursor-pointer accent-[#E5FF00] mb-3"
          />

          <label className="block text-xs font-mono mb-1">
            Height: <span className="font-bold">{height} cm</span>
          </label>
          <input
            type="range"
            min={140}
            max={200}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="w-full h-2 bg-black appearance-none cursor-pointer accent-[#E5FF00] mb-3"
          />

          <div className="font-mono text-xs text-gray-600 mb-1">
            BMI = {weight} / ({height}/100)²
          </div>
          <motion.div
            className={`text-3xl font-mono font-bold border-2 border-black px-3 py-2 text-center shadow-[2px_2px_0_black] ${getBMIColor(bmi)}`}
            key={bmi.toFixed(1)}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            {bmi.toFixed(1)}
          </motion.div>
          <div className="font-mono text-xs font-bold text-center mt-2">{getBMICategory(bmi)}</div>
        </div>

        {/* Raw Price → Log Price */}
        <div className="border-[3px] border-black p-4 bg-white shadow-[4px_4px_0_black]">
          <div className="font-mono text-xs font-bold bg-[#E5FF00] border-2 border-black px-2 py-1 mb-3 inline-block">
            FEATURE ENGINEERING: Log Transform
          </div>
          <h3 className="font-bold mb-2">RAW PRICE → LOG PRICE</h3>

          <label className="block text-xs font-mono mb-1">
            Price: <span className="font-bold">${rawPrice.toLocaleString()}</span>
          </label>
          <input
            type="range"
            min={100}
            max={1000000}
            step={100}
            value={rawPrice}
            onChange={(e) => setRawPrice(Number(e.target.value))}
            className="w-full h-2 bg-black appearance-none cursor-pointer accent-[#E5FF00] mb-3"
          />

          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="border-2 border-black p-2 text-center">
              <div className="text-xs font-mono text-gray-500">Raw</div>
              <div className="font-mono text-sm font-bold">${rawPrice.toLocaleString()}</div>
            </div>
            <div className="border-2 border-black p-2 text-center bg-[#E5FF00]/30">
              <div className="text-xs font-mono text-gray-500">Log</div>
              <div className="font-mono text-sm font-bold">{logPrice.toFixed(2)}</div>
            </div>
          </div>

          <div className="border-2 border-black bg-[#F2F0EA] p-2">
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full">
              {pricePoints.map((p, i) => {
                const x = (i / (pricePoints.length - 1)) * (chartW - 20) + 10;
                const logY = chartH - 10 - (p.log / maxLog) * (chartH - 20);
                const rawY = chartH - 10 - (p.raw / 1000000) * (chartH - 20);
                return (
                  <g key={i}>
                    <circle cx={x} cy={rawY} r={1.5} fill="#ccc" />
                    <circle cx={x} cy={logY} r={1.5} fill="#E5FF00" stroke="black" strokeWidth={0.5} />
                  </g>
                );
              })}
              <text x={chartW / 2} y={chartH - 1} textAnchor="middle" className="font-mono" fontSize={8}>
                gray=raw, yellow=log
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Summary Table */}
      <div className="border-[3px] border-black overflow-hidden">
        <div className="bg-[#E5FF00] border-b-[3px] border-black px-4 py-2 font-mono text-sm font-bold">
          TRANSFORMATION SUMMARY
        </div>
        <table className="w-full text-sm font-mono">
          <thead>
            <tr className="border-b-2 border-black">
              <th className="border-r-2 border-black px-3 py-2 text-left text-xs">Raw Feature</th>
              <th className="border-r-2 border-black px-3 py-2 text-left text-xs">Transformation</th>
              <th className="border-r-2 border-black px-3 py-2 text-left text-xs">New Feature</th>
              <th className="px-3 py-2 text-left text-xs">Why</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Date of Birth", "Subtract from current year", "Age", "Numeric, meaningful"],
              ["Weight, Height", "weight / height²", "BMI", "Captures relationship"],
              ["Price", "Natural log", "LogPrice", "Reduces skew"],
            ].map(([raw, trans, feat, why], i) => (
              <tr key={i} className="border-b border-black last:border-b-0">
                <td className="border-r-2 border-black px-3 py-2 font-bold">{raw}</td>
                <td className="border-r-2 border-black px-3 py-2">{trans}</td>
                <td className="border-r-2 border-black px-3 py-2 bg-[#E5FF00]/20 font-bold">{feat}</td>
                <td className="px-3 py-2">{why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
