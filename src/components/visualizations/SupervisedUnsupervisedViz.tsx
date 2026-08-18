"use client";

import { motion } from "motion/react";

interface Point {
  x: number;
  y: number;
}

const classA: Point[] = [
  { x: 1.5, y: 7.2 },
  { x: 2.0, y: 6.8 },
  { x: 2.5, y: 7.5 },
  { x: 1.8, y: 8.0 },
  { x: 3.0, y: 6.5 },
  { x: 2.2, y: 7.0 },
  { x: 1.2, y: 7.8 },
  { x: 2.8, y: 7.3 },
];

const classB: Point[] = [
  { x: 7.0, y: 3.0 },
  { x: 7.5, y: 3.5 },
  { x: 8.0, y: 2.8 },
  { x: 7.2, y: 2.5 },
  { x: 8.5, y: 3.2 },
  { x: 7.8, y: 3.8 },
  { x: 8.2, y: 2.0 },
  { x: 6.8, y: 3.3 },
];

const allPoints = [...classA, ...classB];

const comparisonRows = [
  { dimension: "Data", supervised: "Labeled", unsupervised: "Unlabeled" },
  { dimension: "Target", supervised: "Known (y)", unsupervised: "None" },
  { dimension: "Goal", supervised: "Predict y from x", unsupervised: "Find structure" },
  { dimension: "Examples", supervised: "Regression, Classification", unsupervised: "Clustering, Dim. Reduction" },
  { dimension: "Tasks", supervised: "y = f(x)", unsupervised: "Group similar x" },
  { dimension: "Evaluation", supervised: "MSE, Accuracy, F1", unsupervised: "Silhouette, Domain expert" },
];

function ScatterPlot({
  title,
  points,
  labeled,
  showBoundary,
}: {
  title: string;
  points: { classA: Point[]; classB: Point[] };
  labeled: boolean;
  showBoundary: boolean;
}) {
  const padding = 1;
  const xMin = 0;
  const xMax = 10;
  const yMin = 0;
  const yMax = 10;

  const toSvgX = (x: number) => ((x - xMin) / (xMax - xMin)) * 360 + padding * 20;
  const toSvgY = (y: number) => ((yMax - y) / (yMax - yMin)) * 260 + padding * 10;

  const boundaryPath = showBoundary
    ? `M ${toSvgX(0)} ${toSvgY(5.2)} C ${toSvgX(3)} ${toSvgY(5.0)}, ${toSvgX(6)} ${toSvgY(5.3)}, ${toSvgX(10)} ${toSvgY(4.8)}`
    : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="border-2 border-black bg-[var(--bg)] shadow-[4px_4px_0_black]"
    >
      <div className="border-b-2 border-black px-3 py-2 bg-gray-50">
        <h4 className="font-heading text-xs sm:text-sm font-bold tracking-wider uppercase text-center">
          {title}
        </h4>
      </div>
      <div className="p-2">
        <svg viewBox="0 0 400 300" className="w-full" aria-label={title}>
          {/* Grid */}
          {[2, 4, 6, 8].map((v) => (
            <g key={v}>
              <line
                x1={toSvgX(v)} y1={toSvgY(0)}
                x2={toSvgX(v)} y2={toSvgY(10)}
                stroke="#000" strokeOpacity={0.08} strokeWidth={0.5}
              />
              <line
                x1={toSvgX(0)} y1={toSvgY(v)}
                x2={toSvgX(10)} y2={toSvgY(v)}
                stroke="#000" strokeOpacity={0.08} strokeWidth={0.5}
              />
            </g>
          ))}

          {/* Axes */}
          <line x1={toSvgX(0)} y1={toSvgY(0)} x2={toSvgX(10)} y2={toSvgY(0)} stroke="black" strokeWidth={1.5} />
          <line x1={toSvgX(0)} y1={toSvgY(0)} x2={toSvgX(0)} y2={toSvgY(10)} stroke="black" strokeWidth={1.5} />
          <text x={toSvgX(5)} y={toSvgY(0) + 20} textAnchor="middle" className="fill-current" fontSize={10} fontFamily="var(--font-mono)">
            x
          </text>
          <text x={toSvgX(0) - 12} y={toSvgY(5)} textAnchor="middle" className="fill-current" fontSize={10} fontFamily="var(--font-mono)">
            y
          </text>

          {/* Decision boundary */}
          {showBoundary && (
            <path d={boundaryPath} fill="none" stroke="black" strokeWidth={1.5} strokeDasharray="6 3" />
          )}

          {/* Cluster circles (unsupervised) */}
          {!labeled && (
            <>
              <ellipse
                cx={toSvgX(2.1)}
                cy={toSvgY(7.3)}
                rx={45}
                ry={35}
                fill="none"
                stroke="black"
                strokeWidth={1.5}
                strokeDasharray="4 2"
              />
              <ellipse
                cx={toSvgX(7.6)}
                cy={toSvgY(3.0)}
                rx={45}
                ry={35}
                fill="none"
                stroke="black"
                strokeWidth={1.5}
                strokeDasharray="4 2"
              />
            </>
          )}

          {/* Class A points */}
          {points.classA.map((p, i) => (
            <circle
              key={`a-${i}`}
              cx={toSvgX(p.x)}
              cy={toSvgY(p.y)}
              r={4}
              fill={labeled ? "#3B82F6" : "#000"}
              stroke="black"
              strokeWidth={1}
            />
          ))}

          {/* Class B points */}
          {points.classB.map((p, i) => (
            <circle
              key={`b-${i}`}
              cx={toSvgX(p.x)}
              cy={toSvgY(p.y)}
              r={4}
              fill={labeled ? "#EF4444" : "#000"}
              stroke="black"
              strokeWidth={1}
            />
          ))}

          {/* Legend */}
          {labeled && (
            <g>
              <circle cx={toSvgX(8.5)} cy={toSvgY(9)} r={4} fill="#3B82F6" stroke="black" strokeWidth={1} />
              <text x={toSvgX(8.5) + 8} y={toSvgY(9) + 3.5} fontSize={9} fontFamily="var(--font-mono)">Class A</text>
              <circle cx={toSvgX(8.5)} cy={toSvgY(8.3)} r={4} fill="#EF4444" stroke="black" strokeWidth={1} />
              <text x={toSvgX(8.5) + 8} y={toSvgY(8.3) + 3.5} fontSize={9} fontFamily="var(--font-mono)">Class B</text>
            </g>
          )}
          {!labeled && (
            <text x={toSvgX(8.5) + 8} y={toSvgY(9) + 3.5} fontSize={9} fontFamily="var(--font-mono)">
              ● All points (no labels)
            </text>
          )}
        </svg>
      </div>
    </motion.div>
  );
}

export default function SupervisedUnsupervisedViz() {
  return (
    <div className="w-full border-2 border-black bg-[var(--bg)] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <h3 className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-6">
        Supervised vs Unsupervised
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <ScatterPlot
          title="Supervised: Labeled Data"
          points={{ classA, classB }}
          labeled={true}
          showBoundary={true}
        />
        <ScatterPlot
          title="Unsupervised: Unlabeled Data"
          points={{ classA, classB }}
          labeled={false}
          showBoundary={false}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="border-2 border-black shadow-[4px_4px_0_black] overflow-hidden"
      >
        <div className="bg-gray-50 border-b-2 border-black px-3 py-2">
          <h4 className="font-heading text-xs sm:text-sm font-bold tracking-wider uppercase">
            Comparison
          </h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-black">
                <th className="font-heading text-left px-3 py-2 font-bold tracking-wider uppercase bg-gray-100 w-1/5">
                  Dimension
                </th>
                <th className="font-heading text-left px-3 py-2 font-bold tracking-wider uppercase bg-blue-50 w-2/5">
                  Supervised
                </th>
                <th className="font-heading text-left px-3 py-2 font-bold tracking-wider uppercase bg-orange-50 w-2/5">
                  Unsupervised
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr
                  key={row.dimension}
                  className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="font-heading font-bold px-3 py-2 border-r border-black/10">
                    {row.dimension}
                  </td>
                  <td className="font-mono px-3 py-2 border-r border-black/10">
                    {row.supervised}
                  </td>
                  <td className="font-mono px-3 py-2">
                    {row.unsupervised}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
