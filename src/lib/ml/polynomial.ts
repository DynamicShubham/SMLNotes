// Polynomial feature generation and Vandermonde matrix construction

import type { DataPoint } from './types';

/**
 * Generate polynomial features for a single x value.
 * Returns [1, x, x², ..., x^degree]
 */
export function generatePolynomialFeatures(x: number, degree: number): number[] {
  const features: number[] = [1];
  for (let i = 1; i <= degree; i++) {
    features.push(Math.pow(x, i));
  }
  return features;
}

/**
 * Build the full Vandermonde matrix from data points.
 * Each row is [1, xᵢ, xᵢ², ..., xᵢ^degree].
 */
export function generateVandermonde(data: DataPoint[], degree: number): number[][] {
  return data.map((point) => generatePolynomialFeatures(point.x, degree));
}
