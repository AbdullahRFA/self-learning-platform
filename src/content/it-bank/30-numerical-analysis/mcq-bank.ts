const slug = "30-1-common-numerical-methods";
const questions = [
  "Which condition supports bisection on [a,b]?", "How is the next bisection estimate selected?", "What happens to the bisection bracket width per iteration?",
  "How does false position choose a root estimate?", "What does false position preserve?", "What can slow false position?",
  "Which geometric construction underlies Newton–Raphson?", "Which is the Newton–Raphson update?", "When is a Newton step undefined?",
  "What is a key property of Lagrange interpolation?", "What does an interpolating polynomial satisfy?", "When is forward difference interpolation most suitable?",
  "How is u defined in Newton forward interpolation?", "Where is Newton backward interpolation convenient?", "How is u defined for the backward formula?",
  "What geometric approximation does the trapezoidal rule use?", "Which interval count is allowed by the composite trapezoidal rule?", "How many subintervals are required by composite Simpson 1/3?",
  "Which coefficient pattern belongs to Simpson 1/3?", "What is fitted in Simpson 3/8?", "Which interval count is required by Simpson 3/8?",
  "Which coefficient pattern belongs to composite Simpson 3/8?", "What should be checked before applying a composite integration rule?", "How should intermediate rounding be handled?", "What does interpolation estimate?",
] as const;
const rows = [
  ["A sign change across a continuous function's interval", "A derivative equal to zero at every point", "Two equal endpoint values", "A midpoint equal to zero", 0, "Continuity and opposite endpoint signs ensure at least one root in the bracket.", "easy"],
  ["The midpoint of the current bracket", "The secant line's x-intercept", "The tangent line's y-intercept", "The arithmetic mean of function values", 0, "Bisection chooses the midpoint and retains the half interval with a sign change.", "easy"],
  ["The interval width halves each iteration", "The interval width triples each iteration", "The derivative doubles each iteration", "The function becomes linear", 0, "Bisection halves a sign-changing interval at every step.", "medium"],
  ["It uses the secant through endpoint function values", "It differentiates twice", "It integrates the endpoint values", "It selects the interval midpoint", 0, "False position estimates the root as the x-intercept of the line through (a,f(a)) and (b,f(b)).", "easy"],
  ["A sign-changing bracket", "A zero derivative at the root estimate", "Equally spaced samples", "An even number of intervals", 0, "False position maintains a sign-changing bracket, assuming continuity.", "medium"],
  ["The same endpoint may remain fixed for many steps", "It always halves the interval", "It does not use function values", "It requires an even number of intervals", 0, "Unequal endpoint function magnitudes can keep the secant intercept near one endpoint, causing stagnation.", "hard"],
  ["A tangent line at the current estimate", "A secant through the bracket endpoints", "An area under the curve", "A finite difference table only", 0, "Newton–Raphson uses the tangent slope f′(xₙ) to project its next root estimate.", "easy"],
  ["xₙ − f(xₙ)/f′(xₙ)", "xₙ − f′(xₙ)/f(xₙ)", "(a+b)/2", "a − f(a)(b−a)/(f(b)−f(a))", 0, "The Newton update subtracts the function value divided by the derivative from the current estimate.", "easy"],
  ["A zero or near-zero derivative", "An even number of intervals", "Unequal data spacing", "Opposite endpoint signs", 0, "A zero derivative makes the Newton update undefined; a very small derivative can create a huge unstable step.", "medium"],
  ["A polynomial through distinct data points, even if x spacing varies", "A root bracket that always shrinks by half", "An integral rule for even intervals", "A derivative table requiring equal x spacing", 0, "Lagrange interpolation constructs a polynomial through the supplied distinct x coordinates without requiring equal spacing.", "medium"],
  ["The values of the polynomial at the listed x coordinates", "The derivative at every point", "The exact integral for every function", "A guaranteed value outside the data range", 0, "The interpolating polynomial passes through each supplied data point.", "easy"],
  ["Equally spaced x values and a target near the start of the table", "Unequally spaced x values and a target outside the table", "A derivative that vanishes", "An odd number of integration intervals", 0, "Newton forward differences are intended for equally spaced data and are convenient near the first entry.", "medium"],
  ["u = (x − x₀)/h", "u = (x − xₙ)/h", "u = h/(x − x₀)", "u = x₀ + h", 0, "The forward formula measures the target's scaled distance from the first tabular value.", "medium"],
  ["Near the end of an equally spaced table", "Only for unequal spacing", "Only for two data points", "Outside all data values", 0, "Backward interpolation starts from the last tabular value and is convenient near the table's end.", "easy"],
  ["u = (x − xₙ)/h", "u = (x − x₀)/h", "u = h/(x − xₙ)", "u = x + xₙ", 0, "The backward parameter is measured from the final tabular coordinate.", "medium"],
  ["The area under each adjacent pair is approximated by a trapezoid", "A cubic is fitted over every three intervals", "A tangent is drawn at every sample", "The interval count must be even", 0, "The composite trapezoidal rule sums trapezoid panels using endpoint and interior ordinates.", "easy"],
  ["Any positive number of equal subintervals", "Only an even number", "Only a multiple of three", "Exactly one", 0, "The composite trapezoidal rule has no parity restriction on its positive subinterval count.", "easy"],
  ["Even", "Odd", "Divisible by three only", "Prime", 0, "Simpson 1/3 groups intervals in pairs, so the total number must be even.", "easy"],
  ["1, 4, 2, 4, …, 1", "1, 3, 3, 2, …, 1", "1, 2, 2, 2, …, 1", "1, 6, 1, 6, …, 1", 0, "Simpson 1/3 gives coefficient 4 to odd-index interior ordinates and 2 to even-index interior ordinates.", "medium"],
  ["A cubic fit over each group of three subintervals", "A parabola over one interval", "A trapezoid over each pair", "A tangent approximation at the midpoint", 0, "Simpson 3/8 is derived by integrating a cubic interpolant across three equal subintervals.", "medium"],
  ["A multiple of three", "An even number only", "Any odd number", "A multiple of two and five", 0, "Composite Simpson 3/8 groups panels in threes, so n must be divisible by three.", "easy"],
  ["1, 3, 3, 2, 3, 3, 2, …, 1", "1, 4, 2, 4, …, 1", "1, 2, 2, 2, …, 1", "1, 3, 2, 3, …, 1", 0, "Interior indices divisible by three get coefficient 2; other interior points get 3.", "medium"],
  ["Use h = (b−a)/n and verify the method's interval restriction", "Set h = n/(b−a) and round every sample first", "Use unequal intervals without adjustment", "Discard all interior ordinates", 0, "These composite rules assume equal spacing; Simpson's rules also impose interval-count conditions.", "medium"],
  ["Carry guard digits; round only the final answer", "Round every intermediate value first", "Always round to an integer", "Never state rounding precision", 0, "Carry extra digits during intermediate operations and round the final result to the requested precision.", "easy"],
  ["Estimate a value within the range of known data", "Estimate a value outside the data range", "Find a derivative from no data", "Compute an area under every curve exactly", 0, "Interpolation estimates between known data points; estimates outside them are extrapolation.", "easy"],
] as const;

export const mcqs = rows.map(([a, b, c, d, correctIndex, explanation, difficulty], index) => {
  const options = [a, b, c, d];
  const shift = index % options.length;
  const shuffledOptions = [...options.slice(shift), ...options.slice(0, shift)];
  return ({
  id: `30-mcq-${String(index + 1).padStart(3, "0")}`,
  subtopicSlug: slug,
  question: questions[index]!, options: shuffledOptions, correctIndex: (correctIndex + options.length - shift) % options.length, explanation, difficulty,
  });
});
