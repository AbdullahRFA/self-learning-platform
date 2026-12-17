import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { Formula } from "../../../components/lesson/formula";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

const rootSteps = [
  { description: "Bracket a root with opposite signs, f(1) = −1 and f(2) = 2.", content: <p>For f(x) = x² − 2, [1, 2] contains a root because f(1)f(2) &lt; 0.</p> },
  { description: "Bisection uses the midpoint; false position uses a secant intercept.", content: <p>Bisection: x₁ = 1.5. False position: x₁ = (1·2 − 2·(−1))/(2 − (−1)) = 4/3.</p> },
  { description: "Newton–Raphson uses the tangent and repeats until the stopping rule is met.", content: <p>From x₀ = 1.5: x₁ = 1.5 − 0.25/3 = 1.416667. Stop when |f(xₙ)| ≤ 0.0005 or |xₙ − xₙ₋₁| ≤ 0.0005.</p> },
];
const areaSteps = [
  { description: "Sample equally spaced ordinates y₀ … yₙ with spacing h.", content: <p>For y = x² on [0, 2], samples at x = 0, 1, 2 are 0, 1, 4.</p> },
  { description: "Trapezoids join adjacent samples with straight lines.", content: <p>Area = h/2 [y₀ + 2y₁ + y₂] = 1/2 [0 + 2 + 4] = 3.</p> },
  { description: "Simpson 1/3 fits parabolic arcs across pairs of intervals.", content: <p>Area = h/3 [y₀ + 4y₁ + y₂] = 1/3 [0 + 4 + 4] = 8/3.</p> },
];

export default function CommonNumericalMethodsLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Numerical analysis">Methods that approximate roots, function values, or definite integrals when an exact symbolic result is unavailable or inconvenient.</Definition>
      <h3 className="text-lg font-semibold">Root finding</h3>
      <p>A root α satisfies f(α) = 0. Bisection and false position maintain a sign-changing bracket (continuity guarantees a root); Newton–Raphson uses a derivative and a starting estimate.</p>
      <Formula expression="x_{n+1}=\\frac{a_n+b_n}{2}\\quad\\text{(bisection)};\\qquad x_{n+1}=a_n-\\frac{f(a_n)(b_n-a_n)}{f(b_n)-f(a_n)}\\quad\\text{(false position)}" label="Bisection midpoint and false-position secant estimate" display />
      <Formula expression="x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}" label="Newton Raphson iteration: next estimate equals current estimate minus function value divided by derivative" display />
      <ComparisonTable caption="Root-finding method comparison" headers={["Method", "Requirement", "Strength / limitation"]} rows={[["Bisection", "Continuous f and f(a)f(b) < 0", "Guaranteed bracket contraction; usually slower"], ["False position", "Continuous f and f(a)f(b) < 0", "Secant estimate stays bracketed; one endpoint can stagnate"], ["Newton–Raphson", "Derivative and useful initial guess", "Often fast near a simple root; can diverge or meet zero derivative"]]} />
      <p>For bisection after n halvings, bracket width is (b₀ − a₀)/2ⁿ; midpoint error is at most half that width. Stop when the absolute change or bracket error is within the stated tolerance, or when |f(x)| is sufficiently small. Report the criterion and round only the final reported value (here, six decimal places).</p>
      <h3 className="mt-5 text-lg font-semibold">Interpolation</h3>
      <Definition term="Interpolation">Estimating a value within the range of known data points. Extrapolation estimates outside that range and is generally less reliable.</Definition>
      <Formula expression="P(x)=\\sum_{i=0}^{n} y_i\\prod_{j\\ne i}\\frac{x-x_j}{x_i-x_j}" label="Lagrange interpolation polynomial" display />
      <Formula expression="P(x)=y_0+u\\Delta y_0+\\frac{u(u-1)}{2!}\\Delta^2y_0+\\cdots,\\quad u=\\frac{x-x_0}{h}" label="Newton forward interpolation formula for equally spaced data" display />
      <p>Newton backward uses the last entry yₙ and backward differences: P(x) = yₙ + u∇yₙ + u(u+1)∇²yₙ/2! + …, where u = (x − xₙ)/h. Forward is convenient near the beginning of an equally spaced table; backward near its end. Lagrange works for distinct, not necessarily equally spaced x values.</p>
      <h3 className="mt-5 text-lg font-semibold">Numerical integration</h3>
      <p>For equally spaced ordinates with h = (b − a)/n:</p>
      <Formula expression="T=\\frac{h}{2}[y_0+2\\sum_{i=1}^{n-1}y_i+y_n]" label="Composite trapezoidal rule" display />
      <Formula expression="S_{1/3}=\\frac{h}{3}[y_0+y_n+4\\sum_{i\\ odd}y_i+2\\sum_{i\\ even,\\ 0&lt;i&lt;n}y_i]" label="Composite Simpson one third rule; n must be even" display />
      <Formula expression="S_{3/8}=\\frac{3h}{8}[y_0+y_n+3\\sum_{i\\not\equiv0\\pmod3}y_i+2\\sum_{i\\equiv0\\pmod3,\\ 0&lt;i&lt;n}y_i]" label="Composite Simpson three eighths rule; n must be divisible by three" display />
      <ComparisonTable caption="Integration rule requirements" headers={["Rule", "Subinterval count", "Curve assumption"]} rows={[["Trapezoidal", "Any positive n", "Straight line per panel"], ["Simpson 1/3", "Even n", "Parabola per two panels"], ["Simpson 3/8", "n divisible by 3", "Cubic fit per three panels"]]} />
      <ExamTip>Check equal spacing and the Simpson interval-count condition before substituting. Carry guard digits through the calculation; state the requested rounding at the end.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Root diagram:</strong> a sign-changing interval brackets the x-axis crossing; midpoint, secant and tangent estimates refine the approximation.</p>
      <svg role="img" aria-label="A curve crosses the x axis inside a bracket from a to b, with midpoint m" viewBox="0 0 520 160" className="my-3 w-full rounded-xl border border-border"><title>Bracketed root and midpoint</title><path d="M40 25v105h440M70 35Q250 135 440 30" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M70 135v9m185-9v9m185-9v9" stroke="currentColor" strokeWidth="2"/><circle cx="255" cy="78" r="5" fill="currentColor"/><g fill="currentColor" fontSize="15"><text x="62" y="155">a</text><text x="248" y="155">m</text><text x="433" y="155">b</text><text x="264" y="70">root ≈</text></g></svg>
      <LazyVisualizer title="Root-finding iteration" steps={rootSteps} />
      <p className="mt-5"><strong>Area diagram:</strong> equal-width panels approximate the curve area with trapezoids or parabolic arcs.</p>
      <svg role="img" aria-label="Curve and shaded area approximated by equal width panels" viewBox="0 0 520 180" className="my-3 w-full rounded-xl border border-border"><title>Numerical integration panels under a curve</title><path d="M45 145h440M60 145Q190 135 285 82T455 25" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M60 145L60 145L190 130L320 70L450 27V145Z" fill="currentColor" opacity=".16" stroke="currentColor"/><path d="M60 145v-20m130 20v-30m130 30V70m130 75V27" stroke="currentColor" strokeDasharray="4 4"/><text x="240" y="168" fill="currentColor" fontSize="14">equal spacing h</text></svg>
      <LazyVisualizer title="Trapezoidal and Simpson area estimate" steps={areaSteps} />
    </>,
    workedExamples: <>
      <WorkedExample problem="Approximate √2 by Newton–Raphson for f(x) = x² − 2, starting x₀ = 1.5. Give two iterations and round to six decimals." steps={["f′(x) = 2x. Thus x₁ = 1.5 − 0.25/3 = 1.416667 (unrounded: 1.4166667).", "x₂ = 1.4166667 − (1.4166667² − 2)/(2 × 1.4166667) ≈ 1.414216.", "The residual and change have decreased; for a requested two iterations, report the computed estimate to six decimals."]} answer="x₂ ≈ 1.414216 (the exact root is √2 ≈ 1.414214)." />
      <WorkedExample problem="For (0, 1), (1, 2), (2, 5), estimate y at x = 1.5 and integrate the same quadratic on [0, 2]." steps={["Lagrange (or the equally spaced Newton table) gives P(x) = x² + 1; hence P(1.5) = 3.25.", "With h = 1 and y values 1, 2, 5, trapezoidal area = 1/2(1 + 2×2 + 5) = 5.", "Simpson 1/3 area = 1/3(1 + 4×2 + 5) = 4; this is exact for this quadratic."]} answer="Interpolated value 3.25; trapezoidal estimate 5; Simpson 1/3 estimate 4." />
    </>,
    practice: <SelfCheckMcq item={{ question: "Which Simpson rule can be applied directly to five equally spaced ordinates?", options: ["Simpson 1/3 only", "Simpson 3/8 only", "Both rules", "Neither rule"], correctIndex: 0, hint: "Five ordinates form four subintervals.", explanation: "Simpson 1/3 needs an even number of subintervals: four qualifies. Simpson 3/8 needs a multiple of three, so it does not apply to four." }} />,
  }} />;
}
