// Core type definitions for the ML engine

export interface DataPoint {
  x: number;
  y: number;
}

export interface LabeledPoint {
  x: number;
  y: number;
  label: string;
}

export interface RegressionResult {
  coefficients: number[];
  predictions: number[];
  residuals: number[];
  sse: number;
  mse: number;
  rmse: number;
  r2: number;
}

export interface MetricResult {
  sse: number;
  mse: number;
  rmse: number;
  r2: number;
}

export interface CoefficientResult {
  intercept: number;
  coefficients: number[];
  names: string[];
}
