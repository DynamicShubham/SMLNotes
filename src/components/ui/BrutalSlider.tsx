"use client";

interface BrutalSliderProps {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  showValue?: boolean;
  valueLabel?: string;
}

export default function BrutalSlider({
  label,
  min,
  max,
  step,
  value,
  onChange,
  showValue = true,
  valueLabel,
}: BrutalSliderProps) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1">
        <label className="text-xs font-mono font-bold uppercase tracking-wider">
          {label}
        </label>
        {showValue && (
          <span className="font-mono text-sm font-bold bg-[var(--accent)] text-black px-2 py-0.5 border border-black">
            {valueLabel ? `${valueLabel}${value}` : value}
          </span>
        )}
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 appearance-none cursor-pointer border-2 border-black bg-white dark:bg-zinc-800"
        style={{
          background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${pct}%, var(--bg-subtle) ${pct}%, var(--bg-subtle) 100%)`,
        }}
      />
      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          background: var(--fg);
          border: 2px solid var(--fg);
          cursor: pointer;
          margin-top: -8px;
        }
        input[type="range"]::-moz-range-thumb {
          width: 18px;
          height: 18px;
          background: var(--fg);
          border: 2px solid var(--fg);
          border-radius: 0;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
