"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Home, ToggleLeft, ToggleRight } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";

const COEFFS = { b0: 50, b1: 0.08, b2: 15, b3: -1.5 };
const MAX_PRICE = 400;

function predict(
  area: number,
  bedrooms: number,
  age: number,
  features: { area: boolean; bedrooms: boolean; age: boolean }
) {
  let price = COEFFS.b0;
  if (features.area) price += COEFFS.b1 * area;
  if (features.bedrooms) price += COEFFS.b2 * bedrooms;
  if (features.age) price += COEFFS.b3 * age;
  return Math.max(price, 0);
}

interface SliderProps {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  unit?: string;
}

function Slider({ label, min, max, step, value, onChange, unit }: SliderProps) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1">
        <label className="text-xs font-mono font-bold uppercase tracking-wider">{label}</label>
        <span className="font-mono text-sm font-bold bg-[#E5FF00] px-2 py-0.5 border border-black">
          {value.toLocaleString()}{unit ? ` ${unit}` : ""}
        </span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 appearance-none cursor-pointer border-2 border-black bg-white"
        style={{ background: `linear-gradient(to right, #E5FF00 0%, #E5FF00 ${pct}%, #fff ${pct}%, #fff 100%)` }}
      />
    </div>
  );
}

export default function MultipleRegressionDemo() {
  const [area, setArea] = useState(1500);
  const [bedrooms, setBedrooms] = useState(3);
  const [age, setAge] = useState(15);
  const [features, setFeatures] = useState({ area: true, bedrooms: true, age: true });

  const toggleFeature = (key: keyof typeof features) =>
    setFeatures((f) => ({ ...f, [key]: !f[key] }));

  const price = useMemo(() => predict(area, bedrooms, age, features), [area, bedrooms, age, features]);
  const barWidth = Math.min((price / MAX_PRICE) * 100, 100);

  const contributions = useMemo(() => {
    const areaContrib = features.area ? COEFFS.b1 * area : 0;
    const bedContrib = features.bedrooms ? COEFFS.b2 * bedrooms : 0;
    const ageContrib = features.age ? COEFFS.b3 * age : 0;
    const total = Math.abs(areaContrib) + Math.abs(bedContrib) + Math.abs(ageContrib) || 1;
    return {
      area: { value: areaContrib, pct: (Math.abs(areaContrib) / total) * 100 },
      bedrooms: { value: bedContrib, pct: (Math.abs(bedContrib) / total) * 100 },
      age: { value: ageContrib, pct: (Math.abs(ageContrib) / total) * 100 },
    };
  }, [area, bedrooms, age, features]);

  const marginal = useMemo(() => {
    const areaOnly = features.area ? COEFFS.b1 * area : 0;
    const bedOnly = features.bedrooms ? COEFFS.b2 * bedrooms : 0;
    const ageOnly = features.age ? COEFFS.b3 * age : 0;
    return { area: areaOnly, bedrooms: bedOnly, age: ageOnly };
  }, [area, bedrooms, age, features]);

  return (
    <div className="w-full border-[3px] border-black bg-[#F2F0EA] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <motion.h3
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-4"
      >
        Multiple Regression Demo
      </motion.h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-4">
          <div className="border-2 border-black bg-white p-4">
            <div className="flex items-center gap-2 mb-3">
              <Home size={16} />
              <span className="font-mono text-xs font-bold uppercase tracking-wider">House Features</span>
            </div>
            <div className="space-y-4">
              <div>
                <Slider label="Area" min={500} max={3000} step={50} value={area} onChange={setArea} unit="sq ft" />
                <button onClick={() => toggleFeature("area")} className="mt-1 flex items-center gap-1 font-mono text-[10px] uppercase">
                  {features.area ? <ToggleRight size={14} className="text-green-600" /> : <ToggleLeft size={14} className="text-gray-400" />}
                  {features.area ? "Enabled" : "Disabled"}
                </button>
              </div>
              <div>
                <Slider label="Bedrooms" min={1} max={6} step={1} value={bedrooms} onChange={setBedrooms} />
                <button onClick={() => toggleFeature("bedrooms")} className="mt-1 flex items-center gap-1 font-mono text-[10px] uppercase">
                  {features.bedrooms ? <ToggleRight size={14} className="text-green-600" /> : <ToggleLeft size={14} className="text-gray-400" />}
                  {features.bedrooms ? "Enabled" : "Disabled"}
                </button>
              </div>
              <div>
                <Slider label="Age" min={0} max={50} step={1} value={age} onChange={setAge} unit="years" />
                <button onClick={() => toggleFeature("age")} className="mt-1 flex items-center gap-1 font-mono text-[10px] uppercase">
                  {features.age ? <ToggleRight size={14} className="text-green-600" /> : <ToggleLeft size={14} className="text-gray-400" />}
                  {features.age ? "Enabled" : "Disabled"}
                </button>
              </div>
            </div>
          </div>

          <div className="border-2 border-black bg-white p-4">
            <div className="font-mono text-xs font-bold uppercase tracking-wider mb-2">Equation</div>
            <div className="font-mono text-xs break-all">
              <InlineMath math={`y = ${COEFFS.b0} + ${COEFFS.b1}\\times \\text{Area} + ${COEFFS.b2}\\times \\text{Bedrooms} - ${Math.abs(COEFFS.b3)}\\times \\text{Age}`} />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="border-2 border-black bg-white p-4">
            <div className="font-mono text-xs font-bold uppercase tracking-wider mb-2">Predicted Price</div>
            <motion.div
              key={Math.round(price)}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="font-mono text-3xl sm:text-4xl font-bold text-center py-2"
            >
              ${price.toFixed(0)}K
            </motion.div>
            <div className="w-full h-8 border-2 border-black bg-white mt-2 overflow-hidden">
              <motion.div
                className="h-full bg-[#E5FF00]"
                animate={{ width: `${barWidth}%` }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              />
            </div>
            <div className="flex justify-between font-mono text-[10px] mt-1">
              <span>$0K</span>
              <span>${MAX_PRICE}K</span>
            </div>
          </div>

          <div className="border-2 border-black bg-white p-4">
            <div className="font-mono text-xs font-bold uppercase tracking-wider mb-3">Feature Contributions</div>
            <div className="space-y-2">
              {(["area", "bedrooms", "age"] as const).map((key) => (
                <div key={key}>
                  <div className="flex justify-between font-mono text-[11px] mb-0.5">
                    <span className="uppercase">{key}</span>
                    <span>{contributions[key].value >= 0 ? "+" : ""}{contributions[key].value.toFixed(1)}K</span>
                  </div>
                  <div className="w-full h-4 border border-black bg-white">
                    <div
                      className="h-full bg-black"
                      style={{ width: `${contributions[key].pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-2 border-black bg-white p-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider mb-2">Marginal Contributions</div>
            <div className="space-y-1 font-mono text-[11px]">
              <div className="flex justify-between">
                <span>Area alone:</span>
                <span className="font-bold">+${marginal.area.toFixed(1)}K</span>
              </div>
              <div className="flex justify-between">
                <span>Bedrooms alone:</span>
                <span className="font-bold">+${marginal.bedrooms.toFixed(1)}K</span>
              </div>
              <div className="flex justify-between">
                <span>Age alone:</span>
                <span className="font-bold">{marginal.age.toFixed(1)}K</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 text-center"
      >
        <span className="inline-block border-2 border-black px-3 py-1 font-mono text-[11px] font-bold uppercase bg-[#E5FF00]">
          Holding other variables constant, each additional bedroom adds $15K
        </span>
      </motion.div>
    </div>
  );
}
