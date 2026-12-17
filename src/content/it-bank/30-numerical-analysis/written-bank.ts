export const written = [
  {
    id: "30-wr-01", subtopicSlug: "30-1-common-numerical-methods", marks: 5,
    question: "Use one bisection step and one false-position step to estimate a root of f(x) = x² − 2 on [1, 2]. Show the sign test and round estimates to four decimal places.",
    modelAnswer: "f(1) = −1 and f(2) = 2, so the continuous function has a root in [1,2]. Bisection midpoint: 1.5000, where f(1.5) = 0.25; retain [1,1.5]. False position on the original bracket gives [1·2 − 2·(−1)]/[2 − (−1)] = 4/3 = 1.3333, where f(4/3) = −2/9; retain [4/3,2]. These are first-step estimates, not converged answers.",
    rubric: [{ criterion: "Endpoint values and sign-changing bracket", points: 1 }, { criterion: "Correct midpoint and sign update", points: 2 }, { criterion: "Correct false-position formula and estimate", points: 1 }, { criterion: "Correct sign update and stated rounding", points: 1 }],
  },
  {
    id: "30-wr-02", subtopicSlug: "30-1-common-numerical-methods", marks: 5,
    question: "For data (0,1), (1,2), (2,5), estimate y at x = 1.5 by Lagrange interpolation and state whether forward/backward differences are also applicable.",
    modelAnswer: "The unique quadratic through the points is P(x) = x² + 1. Thus P(1.5) = 1.5² + 1 = 3.25. The x values are equally spaced with h = 1, so both Newton forward and backward difference formulas are applicable. Forward is typically convenient near x = 0; backward near x = 2. Lagrange itself does not require equal spacing.",
    rubric: [{ criterion: "Lagrange setup or correct interpolating polynomial", points: 2 }, { criterion: "Correct value 3.25", points: 1 }, { criterion: "Recognizes equal spacing permits both Newton formulas", points: 1 }, { criterion: "Correct forward/backward location distinction", points: 1 }],
  },
  {
    id: "30-wr-03", subtopicSlug: "30-1-common-numerical-methods", marks: 10,
    question: "Explain and compare bisection, false position and Newton–Raphson. Apply Newton–Raphson to f(x) = x² − 2 from x₀ = 1.5 for two iterations, show stopping criteria, and report six decimals.",
    modelAnswer: "Bisection requires a continuous function with f(a)f(b) < 0; it bisects and retains the sign-changing half, giving guaranteed contraction. False position also brackets a root but uses the secant x-intercept; an endpoint may stagnate. Newton–Raphson uses xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ), needs a derivative and starting value, and may fail near zero derivative or with a poor start. Here f′(x) = 2x. x₁ = 1.5 − 0.25/3 = 1.4166667. x₂ = x₁ − (x₁²−2)/(2x₁) ≈ 1.4142157, so to six decimals x₂ = 1.414216. A convergence run should stop when |f(xₙ)| ≤ 0.000001 or |xₙ−xₙ₋₁| ≤ 0.000001 (or report max-iteration failure); after exactly two iterations, state that this is a two-step approximation.",
    rubric: [{ criterion: "Bisection condition and operation", points: 2 }, { criterion: "False-position operation and limitation", points: 2 }, { criterion: "Newton formula, derivative and risk", points: 2 }, { criterion: "Correct first iteration", points: 1 }, { criterion: "Correct second iteration and rounding", points: 2 }, { criterion: "Explicit valid stopping criterion", points: 1 }],
  },
  {
    id: "30-wr-04", subtopicSlug: "30-1-common-numerical-methods", marks: 10,
    question: "Given y = x² at x = 0, 1, 2, 3, 4, estimate the integral from 0 to 4 with composite trapezoidal, Simpson 1/3 and Simpson 3/8 rules. State spacing and applicable interval counts; round to four decimals.",
    modelAnswer: "There are n = 4 equal intervals and h = 1; ordinates are 0,1,4,9,16. Trapezoidal = h/2[0 + 2(1+4+9) + 16] = 22. Simpson 1/3 applies because n is even: h/3[0 + 16 + 4(1+9) + 2(4)] = 64/3 = 21.3333. Simpson 3/8 cannot be applied to all four intervals because 4 is not divisible by 3. Apply it to [0,3], then a trapezoid to [3,4]: Simpson 3/8 = 3h/8[0 + 9 + 3(1+4)] = 9, and final trapezoid = (9+16)/2 = 12.5, total 21.5. For this quadratic, Simpson 1/3 is exact; the mixed 3/8-plus-trapezoid estimate is not claimed exact.",
    rubric: [{ criterion: "Correct interval count, spacing and ordinates", points: 2 }, { criterion: "Correct trapezoidal calculation", points: 2 }, { criterion: "Correct Simpson 1/3 eligibility and calculation", points: 2 }, { criterion: "Recognizes 3/8 cannot cover four intervals alone", points: 1 }, { criterion: "Valid 3/8 plus trapezoid calculation", points: 2 }, { criterion: "Correct rounding and accuracy qualification", points: 1 }],
  },
];
