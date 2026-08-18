// Regression methods: simple linear, polynomial (normal equations), multiple linear

import type { DataPoint, CoefficientResult } from './types';
import { generateVandermonde } from './polynomial';
import { matMul, matTranspose, matInverse } from './matrix';

/**
 * Simple linear regression using OLS.
 * β₁ = Σ(xᵢ - x̄)(yᵢ - ȳ) / Σ(xᵢ - x̄)²
 * β₀ = ȳ - β₁x̄
 * Returns coefficients as [intercept, slope] i.e. [β₀, β₁].
 */
export function simpleLinearRegression(data: DataPoint[]): CoefficientResult {
  const n = data.length;
  const sumX = data.reduce((s, p) => s + p.x, 0);
  const sumY = data.reduce((s, p) => s + p.y, 0);
  const meanX = sumX / n;
  const meanY = sumY / n;

  let numerator = 0;
  let denominator = 0;
  for (let i = 0; i < n; i++) {
    const dx = data[i].x - meanX;
    const dy = data[i].y - meanY;
    numerator += dx * dy;
    denominator += dx * dx;
  }

  const slope = denominator === 0 ? 0 : numerator / denominator;
  const intercept = meanY - slope * meanX;

  return {
    intercept,
    coefficients: [slope],
    names: ['x'],
  };
}

/**
 * Evaluate a polynomial at a single point.
 * y = c₀ + c₁x + c₂x² + ...
 * coefficients = [c₀, c₁, c₂, ...]
 */
export function predict(x: number, coefficients: number[]): number {
  let result = 0;
  for (let i = 0; i < coefficients.length; i++) {
    result += coefficients[i] * Math.pow(x, i);
  }
  return result;
}

/**
 * Compute residuals: yᵢ - ŷᵢ for each data point.
 */
export function computeResiduals(data: DataPoint[], coefficients: number[]): number[] {
  return data.map((p) => p.y - predict(p.x, coefficients));
}

/**
 * Polynomial regression using normal equations with Vandermonde matrix.
 * β = (XᵀX)⁻¹Xᵀy
 * Returns coefficients as [intercept, c₁, c₂, ...].
 */
export function polynomialRegression(data: DataPoint[], degree: number): CoefficientResult {
  const X = generateVandermonde(data, degree);
  const y = data.map((p) => [p.y]);

  const Xt = matTranspose(X);
  const XtX = matMul(Xt, X);
  const XtXInv = matInverse(XtX);
  const Xty = matMul(Xt, y);
  const beta = matMul(XtXInv, Xty);

  const coefficients = beta.map((row) => row[0]);
  const names = ['1'];
  for (let i = 1; i <= degree; i++) {
    names.push(`x^${i}`);
  }

  return {
    intercept: coefficients[0],
    coefficients,
    names,
  };
}

/**
 * Multiple linear regression prediction.
 * y = coefficients[0] + Σ(coefficients[i] * features[i])
 */
export function predictMultiple(features: number[][], coefficients: number[]): number[] {
  return features.map((row) => {
    let result = 0;
    for (let i = 0; i < coefficients.length; i++) {
      result += coefficients[i] * row[i];
    }
    return result;
  });
}
