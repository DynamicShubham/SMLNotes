"use client";

import dynamic from "next/dynamic";

const ProgrammingComparison = dynamic(
  () => import("@/components/visualizations/ProgrammingComparison"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const TaxonomyTree = dynamic(
  () => import("@/components/visualizations/TaxonomyTree"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const ApplicationBlocks = dynamic(
  () => import("@/components/visualizations/ApplicationBlocks"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const SupervisedUnsupervisedViz = dynamic(
  () => import("@/components/visualizations/SupervisedUnsupervisedViz"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const MLWorkflow = dynamic(
  () => import("@/components/visualizations/MLWorkflow"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const BiasVarianceLab = dynamic(
  () => import("@/components/visualizations/BiasVarianceLab"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const LinearRegressionPlayground = dynamic(
  () => import("@/components/visualizations/LinearRegressionPlayground"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const OLSVisualization = dynamic(
  () => import("@/components/visualizations/OLSVisualization"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const MultipleRegressionDemo = dynamic(
  () => import("@/components/visualizations/MultipleRegressionDemo"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const PolynomialRegressionPlayground = dynamic(
  () => import("@/components/visualizations/PolynomialRegressionPlayground"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const MSECalculator = dynamic(
  () => import("@/components/visualizations/MSECalculator"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const RMSEVisualization = dynamic(
  () => import("@/components/visualizations/RMSEVisualization"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const R2Visualization = dynamic(
  () => import("@/components/visualizations/R2Visualization"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const FeatureEngineeringDemo = dynamic(
  () => import("@/components/visualizations/FeatureEngineeringDemo"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const FeatureSelectionDemo = dynamic(
  () => import("@/components/visualizations/FeatureSelectionDemo"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const RidgeVisualization = dynamic(
  () => import("@/components/visualizations/RidgeVisualization"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const LassoVisualization = dynamic(
  () => import("@/components/visualizations/LassoVisualization"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);
const RidgeLassoComparison = dynamic(
  () => import("@/components/visualizations/RidgeLassoComparison"),
  { ssr: false, loading: () => <div className="p-8 text-center font-mono text-sm opacity-50">Loading visualization…</div> }
);

interface VisualizationRendererProps {
  visualizationId: string;
}

const VIZ_MAP: Record<string, React.ComponentType> = {
  "programming-comparison": ProgrammingComparison,
  "taxonomy-tree": TaxonomyTree,
  "application-blocks": ApplicationBlocks,
  "supervised-unsupervised": SupervisedUnsupervisedViz,
  "ml-workflow": MLWorkflow,
  "bias-variance": BiasVarianceLab,
  "linear-regression-playground": LinearRegressionPlayground,
  "ols-visualization": OLSVisualization,
  "multiple-regression": MultipleRegressionDemo,
  "polynomial-regression": PolynomialRegressionPlayground,
  "mse-calculator": MSECalculator,
  "rmse-visualization": RMSEVisualization,
  "r2-visualization": R2Visualization,
  "feature-engineering": FeatureEngineeringDemo,
  "feature-selection": FeatureSelectionDemo,
  "ridge-visualization": RidgeVisualization,
  "lasso-visualization": LassoVisualization,
  "ridge-lasso-comparison": RidgeLassoComparison,
};

export default function VisualizationRenderer({ visualizationId }: VisualizationRendererProps) {
  const Viz = VIZ_MAP[visualizationId];
  if (!Viz) return null;

  return (
    <div className="border-[3px] border-black">
      <div className="bg-black text-[var(--bg)] px-4 py-2 text-[10px] font-mono font-bold tracking-widest">
        VISUAL LAB
      </div>
      <div className="p-4">
        <Viz />
      </div>
    </div>
  );
}
