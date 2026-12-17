export type Iteration = { iteration: number; x: number; fx: number; error: number };
export type Point = { x: number; y: number };

export function bisection(f: (x: number) => number, a: number, b: number, tolerance = 1e-6, maxIterations = 100): Iteration[] {
  if (!(a < b) || f(a) * f(b) > 0 || tolerance <= 0) throw new Error("Bisection requires a < b, opposite endpoint signs, and positive tolerance.");
  const rows: Iteration[] = [];
  for (let n = 1; n <= maxIterations; n++) {
    const x = (a + b) / 2;
    const fx = f(x);
    if (fx === 0) { rows.push({ iteration: n, x, fx, error: 0 }); break; }
    if (f(a) * fx < 0) b = x; else a = x;
    const error = (b - a) / 2;
    rows.push({ iteration: n, x, fx, error });
    if (error <= tolerance) break;
  }
  return rows;
}

export function falsePosition(f: (x: number) => number, a: number, b: number, tolerance = 1e-6, maxIterations = 100): Iteration[] {
  if (!(a < b) || f(a) * f(b) > 0 || tolerance <= 0) throw new Error("False position requires a < b, opposite endpoint signs, and positive tolerance.");
  const rows: Iteration[] = [];
  let previous = Number.NaN;
  for (let n = 1; n <= maxIterations; n++) {
    const fa = f(a); const fb = f(b);
    const x = (a * fb - b * fa) / (fb - fa);
    const fx = f(x);
    const error = n === 1 ? Math.abs(b - a) : Math.abs(x - previous);
    rows.push({ iteration: n, x, fx, error });
    if (fx === 0 || (n > 1 && error <= tolerance) || Math.abs(fx) <= tolerance) break;
    if (fa * fx < 0) b = x; else a = x;
    previous = x;
  }
  return rows;
}

export function newtonRaphson(f: (x: number) => number, derivative: (x: number) => number, initial: number, tolerance = 1e-6, maxIterations = 100): Iteration[] {
  if (tolerance <= 0) throw new Error("Tolerance must be positive.");
  const rows: Iteration[] = []; let x = initial;
  for (let n = 1; n <= maxIterations; n++) {
    const fx = f(x); const slope = derivative(x);
    if (!Number.isFinite(slope) || Math.abs(slope) < Number.EPSILON) throw new Error("Derivative is zero or not finite.");
    const next = x - fx / slope; const error = Math.abs(next - x);
    rows.push({ iteration: n, x: next, fx: f(next), error }); x = next;
    if (Math.abs(f(next)) <= tolerance || error <= tolerance) break;
  }
  return rows;
}

function validatePoints(points: readonly Point[]): void {
  if (points.length < 2 || new Set(points.map(({ x }) => x)).size !== points.length) throw new Error("At least two points with distinct x values are required.");
}
function at<T>(items: readonly T[], index: number): T {
  const value = items[index];
  if (value === undefined) throw new Error("Unexpected missing numerical table value.");
  return value;
}
export function lagrange(points: readonly Point[], x: number): number {
  validatePoints(points);
  return points.reduce((sum, point, i) => sum + point.y * points.reduce((product, other, j) => j === i ? product : product * (x - other.x) / (point.x - other.x), 1), 0);
}
function differences(values: readonly number[]): number[][] {
  const table = [Array.from(values)];
  while (at(table, table.length - 1).length > 1) {
    const prev = at(table, table.length - 1); table.push(prev.slice(1).map((value, i) => value - at(prev, i)));
  }
  return table;
}
export function newtonForward(points: readonly Point[], x: number): number {
  validatePoints(points); const h = at(points, 1).x - at(points, 0).x;
  if (h === 0 || points.some((p, i) => i > 0 && Math.abs((p.x - at(points, i - 1).x) - h) > 1e-10)) throw new Error("Forward differences require equally spaced x values.");
  const table = differences(points.map((p) => p.y)); const u = (x - at(points, 0).x) / h;
  let term = 1; let result = at(at(table, 0), 0);
  for (let order = 1; order < table.length; order++) { term *= (u - order + 1) / order; result += term * at(at(table, order), 0); }
  return result;
}
export function newtonBackward(points: readonly Point[], x: number): number {
  validatePoints(points); const h = at(points, 1).x - at(points, 0).x;
  if (h === 0 || points.some((p, i) => i > 0 && Math.abs((p.x - at(points, i - 1).x) - h) > 1e-10)) throw new Error("Backward differences require equally spaced x values.");
  const table = differences(points.map((p) => p.y)); const lastPoint = at(points, points.length - 1); const u = (x - lastPoint.x) / h;
  let term = 1; let result = at(at(table, 0), at(table, 0).length - 1);
  for (let order = 1; order < table.length; order++) { const row = at(table, order); term *= (u + order - 1) / order; result += term * at(row, row.length - 1); }
  return result;
}
function validateSamples(values: readonly number[], h: number): void { if (values.length < 2 || h <= 0) throw new Error("At least two samples and positive spacing are required."); }
export function trapezoidal(values: readonly number[], h: number): number { validateSamples(values, h); return h * (at(values, 0) / 2 + values.slice(1, -1).reduce((s, y) => s + y, 0) + at(values, values.length - 1) / 2); }
export function simpsonOneThird(values: readonly number[], h: number): number {
  validateSamples(values, h); if ((values.length - 1) % 2 !== 0) throw new Error("Simpson 1/3 requires an even number of subintervals.");
  return h / 3 * (at(values, 0) + at(values, values.length - 1) + values.slice(1, -1).reduce((s, y, i) => s + (i % 2 === 0 ? 4 : 2) * y, 0));
}
export function simpsonThreeEighths(values: readonly number[], h: number): number {
  validateSamples(values, h); if ((values.length - 1) % 3 !== 0) throw new Error("Simpson 3/8 requires a number of subintervals divisible by three.");
  return 3 * h / 8 * (at(values, 0) + at(values, values.length - 1) + values.slice(1, -1).reduce((s, y, i) => s + ((i + 1) % 3 === 0 ? 2 : 3) * y, 0));
}
