// ML metrics: SSE, MSE, RMSE, R²

import type { DataPoint, MetricResult } from './types';
import { predict } from './regression';

/**
 * Sum of squared errors: Σ(yᵢ - ŷᵢ)²
 */
export function computeSSE(actual: number[], predicted: number[]): number {
  let sse = 0;
  for (let i = 0; i < actual.length; i++) {
    const diff = actual[i] - predicted[i];
    sse += diff * diff;
  }
  return sse;
}

/**
 * Mean squared error: SSE / n
 */
export function computeMSE(actual: number[], predicted: number[]): number {
  return computeSSE(actual, predicted) / actual.length;
}

/**
 * Root mean squared error: √MSE
 */
export function computeRMSE(actual: number[], predicted: number[]): number {
  return Math.sqrt(computeMSE(actual, predicted));
}

/**
 * R² = 1 - SSres / SStot
 * SStot = Σ(yᵢ - ȳ)²
 */
export function computeR2(actual: number[], predicted: number[]): number {
  const ssRes = computeSSE(actual, predicted);
  const mean = actual.reduce((sum, v) => sum + v, 0) / actual.length;
  let ssTot = 0;
  for (let i = 0; i < actual.length; i++) {
    const diff = actual[i] - mean;
    ssTot += diff * diff;
  }
  if (ssTot === 0) return 1; // Perfect fit when all values are the same
  return 1 - ssRes / ssTot;
}

/**
 * Compute all metrics at once.
 */
export function computeAllMetrics(actual: number[], predicted: number[]): MetricResult {
  return {
    sse: computeSSE(actual, predicted),
    mse: computeMSE(actual, predicted),
    rmse: computeRMSE(actual, predicted),
    r2: computeR2(actual, predicted),
  };
}

/**
 * Compute predictions from data and coefficients, then compute all metrics.
 * coefficients are [intercept, c1, c2, ...] for y = intercept + c1*x + c2*x^2 + ...
 */
export function computeAllFromData(data: DataPoint[], coefficients: number[]): MetricResult {
  const actual = data.map((p) => p.y);
  const predicted = data.map((p) => predict(p.x, coefficients));
  return computeAllMetrics(actual, predicted);
}
