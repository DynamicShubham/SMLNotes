"use client";

import { InlineMath, BlockMath } from "react-katex";

interface MathBlockProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export default function MathBlock({ latex, display = false, className }: MathBlockProps) {
  return (
    <div className={className}>
      {display ? <BlockMath math={latex} /> : <InlineMath math={latex} />}
    </div>
  );
}
