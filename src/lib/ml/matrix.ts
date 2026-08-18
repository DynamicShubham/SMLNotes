// Matrix utility functions: multiply, transpose, inverse via Gauss-Jordan elimination

/**
 * Multiply two matrices A (m×n) and B (n×p). Returns m×p matrix.
 */
export function matMul(a: number[][], b: number[][]): number[][] {
  const m = a.length;
  const n = a[0].length;
  const p = b[0].length;

  const result: number[][] = Array.from({ length: m }, () => new Array(p).fill(0));

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < p; j++) {
      let sum = 0;
      for (let k = 0; k < n; k++) {
        sum += a[i][k] * b[k][j];
      }
      result[i][j] = sum;
    }
  }

  return result;
}

/**
 * Transpose a matrix. If input is m×n, output is n×m.
 */
export function matTranspose(a: number[][]): number[][] {
  const m = a.length;
  const n = a[0].length;
  const result: number[][] = Array.from({ length: n }, () => new Array(m).fill(0));

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      result[j][i] = a[i][j];
    }
  }

  return result;
}

/**
 * Invert a square matrix using Gauss-Jordan elimination with full pivoting.
 * Returns the inverse matrix. Throws if the matrix is singular.
 */
export function matInverse(a: number[][]): number[][] {
  const n = a.length;

  // Build augmented matrix [A | I]
  const aug: number[][] = Array.from({ length: n }, (_, i) => {
    const row = new Array(2 * n).fill(0);
    for (let j = 0; j < n; j++) {
      row[j] = a[i][j];
    }
    row[n + i] = 1;
    return row;
  });

  for (let col = 0; col < n; col++) {
    // Partial pivoting: find the row with the largest absolute value in this column
    let maxRow = col;
    let maxVal = Math.abs(aug[col][col]);
    for (let row = col + 1; row < n; row++) {
      const val = Math.abs(aug[row][col]);
      if (val > maxVal) {
        maxVal = val;
        maxRow = row;
      }
    }

    if (maxVal < 1e-12) {
      throw new Error('Matrix is singular and cannot be inverted.');
    }

    // Swap rows
    if (maxRow !== col) {
      const temp = aug[col];
      aug[col] = aug[maxRow];
      aug[maxRow] = temp;
    }

    // Scale pivot row
    const pivot = aug[col][col];
    for (let j = 0; j < 2 * n; j++) {
      aug[col][j] /= pivot;
    }

    // Eliminate column in all other rows
    for (let row = 0; row < n; row++) {
      if (row === col) continue;
      const factor = aug[row][col];
      for (let j = 0; j < 2 * n; j++) {
        aug[row][j] -= factor * aug[col][j];
      }
    }
  }

  // Extract inverse from the right half
  const inv: number[][] = Array.from({ length: n }, (_, i) => {
    const row = new Array(n);
    for (let j = 0; j < n; j++) {
      row[j] = aug[i][n + j];
    }
    return row;
  });

  return inv;
}
