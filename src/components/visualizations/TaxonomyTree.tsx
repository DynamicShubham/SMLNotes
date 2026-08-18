"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, X } from "lucide-react";

interface TreeNode {
  id: string;
  label: string;
  definition: string;
  example: string;
  application: string;
  children?: TreeNode[];
  isFocus?: boolean;
}

const taxonomyData: TreeNode = {
  id: "ml",
  label: "MACHINE LEARNING",
  definition:
    "A system that learns patterns from data to make predictions or decisions without being explicitly programmed.",
  example: "Learning from historical data",
  application: "Powers all modern AI applications",
  children: [
    {
      id: "supervised",
      label: "SUPERVISED",
      definition:
        "Learns from labeled data to predict outcomes",
      example: "House price prediction",
      application: "Spam detection, medical diagnosis",
      isFocus: true,
      children: [
        {
          id: "regression",
          label: "REGRESSION",
          definition: "Predicts continuous values",
          example: "y = β₀ + β₁x",
          application: "Price prediction, temperature forecasting",
        },
        {
          id: "classification",
          label: "CLASSIFICATION",
          definition: "Predicts discrete categories",
          example: "P(x) → class",
          application: "Email spam, disease diagnosis",
        },
      ],
    },
    {
      id: "unsupervised",
      label: "UNSUPERVISED",
      definition:
        "Finds hidden patterns in unlabeled data",
      example: "Customer segments",
      application: "Market basket analysis",
      children: [
        {
          id: "clustering",
          label: "CLUSTERING",
          definition: "Groups similar data points",
          example: "K-means grouping",
          application: "Customer segmentation",
        },
        {
          id: "dim-reduction",
          label: "DIMENSIONALITY REDUCTION",
          definition: "Reduces number of features",
          example: "PCA projection",
          application: "Data visualization",
        },
      ],
    },
    {
      id: "semi-supervised",
      label: "SEMI-SUPERVISED",
      definition:
        "Uses small labeled + large unlabeled data",
      example: "Web page classification",
      application: "When labeling is expensive",
    },
    {
      id: "reinforcement",
      label: "REINFORCEMENT",
      definition:
        "Learns through trial and error with rewards",
      example: "Game playing AI",
      application: "Robotics, autonomous driving",
    },
  ],
};

function TreeNodeBox({
  node,
  depth,
  onSelect,
  selectedId,
}: {
  node: TreeNode;
  depth: number;
  onSelect: (node: TreeNode) => void;
  selectedId: string | null;
}) {
  const isSelected = selectedId === node.id;
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="flex flex-col items-center">
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: depth * 0.1 + 0.1 }}
        onClick={() => onSelect(node)}
        className={`
          border-2 border-black px-3 py-2 font-heading text-[10px] sm:text-xs font-bold tracking-wider
          uppercase cursor-pointer transition-all text-center min-w-[100px] sm:min-w-[130px]
          ${
            isSelected
              ? "bg-black text-[var(--bg)] shadow-[2px_2px_0_var(--accent)]"
              : node.isFocus
                ? "bg-[var(--accent)] shadow-[4px_4px_0_black]"
                : "bg-[var(--bg)] shadow-[4px_4px_0_black] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0_black]"
          }
        `}
      >
        {node.label}
        {node.isFocus && (
          <span className="block font-mono text-[8px] sm:text-[10px] font-normal tracking-normal mt-0.5 opacity-70">
            (course focus)
          </span>
        )}
      </motion.button>

      {hasChildren && (
        <div className="flex flex-col items-center mt-0">
          <div className="w-0.5 h-4 bg-black" />
          <div className="flex items-start gap-4 sm:gap-6 relative">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-black" />
            {node.children!.map((child, i) => (
              <div key={child.id} className="flex flex-col items-center">
                <div className="w-0.5 h-4 bg-black" />
                <TreeNodeBox
                  node={child}
                  depth={depth + 1}
                  onSelect={onSelect}
                  selectedId={selectedId}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TaxonomyTree() {
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);

  return (
    <div className="w-full border-2 border-black bg-[var(--bg)] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <h3 className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-4">
        ML Taxonomy
      </h3>

      <div className="overflow-x-auto pb-4">
        <div className="min-w-[600px]">
          <TreeNodeBox
            node={taxonomyData}
            depth={0}
            onSelect={setSelectedNode}
            selectedId={selectedNode?.id ?? null}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {selectedNode && (
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 10, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-2 border-black bg-white shadow-[4px_4px_0_black] overflow-hidden"
          >
            <div className="flex items-center justify-between p-3 sm:p-4 border-b-2 border-black bg-gray-50">
              <h4 className="font-heading text-sm sm:text-base font-bold tracking-wider uppercase">
                {selectedNode.label}
              </h4>
              <button
                onClick={() => setSelectedNode(null)}
                className="border-2 border-black p-1 bg-[var(--bg)] hover:bg-black hover:text-[var(--bg)] transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
            <div className="p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="border-2 border-black p-3 bg-[var(--bg)]">
                <div className="font-heading text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-1 text-gray-500">
                  Definition
                </div>
                <p className="font-body text-xs sm:text-sm">
                  {selectedNode.definition}
                </p>
              </div>
              <div className="border-2 border-black p-3 bg-[var(--bg)]">
                <div className="font-heading text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-1 text-gray-500">
                  Example
                </div>
                <p className="font-mono text-xs sm:text-sm">
                  {selectedNode.example}
                </p>
              </div>
              <div className="border-2 border-black p-3 bg-[var(--bg)]">
                <div className="font-heading text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-1 text-gray-500">
                  Application
                </div>
                <p className="font-body text-xs sm:text-sm">
                  {selectedNode.application}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!selectedNode && (
        <div className="text-center font-mono text-xs text-gray-400 mt-2">
          Click a node to see details
        </div>
      )}
    </div>
  );
}
