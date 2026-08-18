"use client";

import { motion } from "motion/react";
import { Home, Mail, CreditCard, Stethoscope, TrendingUp, UserMinus } from "lucide-react";
import type { ComponentType } from "react";

interface AppCard {
  title: string;
  type: "REGRESSION" | "CLASSIFICATION";
  input: string;
  output: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}

const cards: AppCard[] = [
  {
    title: "HOUSE PRICE PREDICTION",
    type: "REGRESSION",
    input: "Area, Bedrooms",
    output: "Price ($)",
    icon: Home,
  },
  {
    title: "SPAM DETECTION",
    type: "CLASSIFICATION",
    input: "Email content",
    output: "Spam / Not Spam",
    icon: Mail,
  },
  {
    title: "CREDIT RISK",
    type: "CLASSIFICATION",
    input: "Income, History",
    output: "Risk Level",
    icon: CreditCard,
  },
  {
    title: "MEDICAL DIAGNOSIS",
    type: "CLASSIFICATION",
    input: "Symptoms, Tests",
    output: "Diagnosis",
    icon: Stethoscope,
  },
  {
    title: "SALES PREDICTION",
    type: "REGRESSION",
    input: "Month, Marketing",
    output: "Revenue ($)",
    icon: TrendingUp,
  },
  {
    title: "CUSTOMER CHURN",
    type: "CLASSIFICATION",
    input: "Usage, Complaints",
    output: "Churn / Stay",
    icon: UserMinus,
  },
];

export default function ApplicationBlocks() {
  return (
    <div className="w-full border-2 border-black bg-[var(--bg)] shadow-[4px_4px_0_black] p-4 sm:p-6">
      <h3 className="font-heading text-lg sm:text-xl font-bold tracking-wider uppercase text-center mb-6">
        Supervised Learning Applications
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((card, index) => {
          const Icon = card.icon;
          const isRegression = card.type === "REGRESSION";
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -3, boxShadow: "6px 6px 0 black" }}
              className="border-2 border-black bg-[var(--bg)] shadow-[4px_4px_0_black] cursor-default transition-colors"
            >
              <div className="flex items-center justify-between p-3 border-b-2 border-black bg-gray-50">
                <div className="flex items-center gap-2">
                  <Icon size={16} />
                  <h4 className="font-heading text-xs sm:text-sm font-bold tracking-wider uppercase">
                    {card.title}
                  </h4>
                </div>
                <span
                  className={`
                    font-mono text-[9px] sm:text-[10px] font-bold px-2 py-0.5 border border-black
                    ${isRegression ? "bg-blue-100" : "bg-red-100"}
                  `}
                >
                  {card.type}
                </span>
              </div>

              <div className="p-3 flex items-center justify-between gap-2">
                <div className="border-2 border-black px-2 py-1.5 bg-white flex-1 text-center">
                  <div className="font-heading text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-gray-400">
                    Input
                  </div>
                  <div className="font-mono text-[10px] sm:text-xs font-bold mt-0.5">
                    {card.input}
                  </div>
                </div>

                <div className="flex items-center shrink-0">
                  <div className="w-3 sm:w-5 h-0.5 bg-black" />
                  <div className="w-0 h-0 border-t-[4px] border-b-[4px] border-l-[5px] border-t-transparent border-b-transparent border-l-black" />
                </div>

                <div className="border-2 border-black px-2 py-1.5 bg-[var(--accent)] flex-1 text-center">
                  <div className="font-heading text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-gray-400">
                    Model
                  </div>
                  <div className="font-mono text-[10px] sm:text-xs font-bold mt-0.5">
                    f(x)
                  </div>
                </div>

                <div className="flex items-center shrink-0">
                  <div className="w-3 sm:w-5 h-0.5 bg-black" />
                  <div className="w-0 h-0 border-t-[4px] border-b-[4px] border-l-[5px] border-t-transparent border-b-transparent border-l-black" />
                </div>

                <div className="border-2 border-black px-2 py-1.5 bg-white flex-1 text-center">
                  <div className="font-heading text-[9px] sm:text-[10px] font-bold tracking-wider uppercase text-gray-400">
                    Output
                  </div>
                  <div className="font-mono text-[10px] sm:text-xs font-bold mt-0.5">
                    {card.output}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
