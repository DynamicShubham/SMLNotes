// Regularized regression: Ridge (L2) and Lasso (L1)

import type { DataPoint, CoefficientResult } from './types';
import { generateVandermonde } from './polynomial';
import { matMul, matTranspose, matInverse } from './matrix';

/**
 * Sign function: returns -1, 0, or 1.
 */
function sign(value: number): number {
  if (value > 0) return 1;
  if (value < 0) return -1;
  return 0;
}

/**
 * Soft-thresholding operator used in Lasso coordinate descent.
 * sign(value) * max(|value| - threshold, 0)
 */
export function softThreshold(value: number, threshold: number): number {
  return sign(value) * Math.max(Math.abs(value) - threshold, 0);
}

/**
 * Ridge (L2) regression using modified normal equations.
 * β = (XᵀX + λI)⁻¹Xᵀy
 * The intercept term (first column) is NOT regularized: I[0][0] = 0.
 */
export function ridgeRegression(
  data: DataPoint[],
  degree: number,
  lambda: number,
): CoefficientResult {
  const X = generateVandermonde(data, degree);
  const y = data.map((p) => [p.y]);

  const Xt = matTranspose(X);
  const XtX = matMul(Xt, X);

  // Build λI with I[0][0] = 0 (don't regularize intercept)
  const n = XtX.length;
  const reg = XtX.map((row) => row.slice());
  for (let i = 0; i < n; i++) {
    reg[i][i] += i === 0 ? 0 : lambda;
  }

  const regInv = matInverse(reg);
  const Xty = matMul(Xt, y);
  const beta = matMul(regInv, Xty);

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
 * Lasso (L1) regression using coordinate descent with soft-thresholding.
 * Initializes with ridge solution, then iterates.
 * λ is the L1 penalty. Default 1000 iterations.
 */
export function lassoRegression(
  data: DataPoint[],
  degree: number,
  lambda: number,
  iterations: number = 1000,
): CoefficientResult {
  const n = data.length;
  const p = degree + 1; // number of features (including intercept)

  const X = generateVandermonde(data, degree);
  const y = data.map((p) => p.y);

  // Initialize with ridge solution
  const ridgeResult = ridgeRegression(data, degree, lambda);
  const beta = ridgeResult.coefficients.slice();

  // Precompute column norms (Xj · Xj) for each feature
  const colNorms: number[] = new Array(p).fill(0);
  for (let j = 0; j < p; j++) {
    let sum = 0;
    for (let i = 0; i < n; i++) {
      sum += X[i][j] * X[i][j];
    }
    colNorms[j] = sum;
  }

  // Coordinate descent iterations
  for (let iter = 0; iter < iterations; iter++) {
    for (let j = 0; j < p; j++) {
      // Compute partial residual without feature j
      // rⱼ = Σᵢ xᵢⱼ * (yᵢ - Σ_{k≠j} xᵢₖ βₖ)
      let rho = 0;
      for (let i = 0; i < n; i++) {
        let residual = y[i];
        for (let k = 0; k < p; k++) {
          if (k !== j) {
            residual -= X[i][k] * beta[k];
          }
        }
        rho += X[i][j] * residual;
      }

      // Update coefficient with soft-thresholding
      // Don't regularize intercept (j === 0)
      if (j === 0) {
        beta[j] = rho / colNorms[j];
      } else {
        beta[j] = softThreshold(rho, lambda) / colNorms[j];
      }
    }
  }

  const names = ['1'];
  for (let i = 1; i <= degree; i++) {
    names.push(`x^${i}`);
  }

  return {
    intercept: beta[0],
    coefficients: beta,
    names,
  };
}
