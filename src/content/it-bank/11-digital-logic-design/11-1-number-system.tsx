import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { RadixPlayground } from "./visualizers";

export default function NumberSystemLesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Radix">
              The radix (base) is the number of distinct digit symbols,
              including zero. A positional numeral&apos;s value is the sum of
              each digit times its radix raised to its position power.
            </Definition>
            <p>
              Binary uses 0–1, octal 0–7, decimal 0–9, and hexadecimal 0–9/A–F.
              Convert to decimal by positional expansion; convert an integer
              from decimal by repeated division and reading remainders upward.
              For fractions, multiply the fractional part repeatedly by the
              target base and read integer parts downward. Binary groups of
              three map to octal digits; groups of four map to hexadecimal
              digits, padding at the radix point as needed.
            </p>
            <p>
              <strong>Signed fixed-width integers:</strong> for n bits,
              sign-magnitude has one sign bit and magnitude bits, with two
              zeros; 1&apos;s complement negates by bitwise inversion, also with
              two zeros; 2&apos;s complement negates by inversion plus one and
              has one zero. The 2&apos;s-complement range is −2ⁿ⁻¹ to 2ⁿ⁻¹−1.
              Subtraction A−B is A + (two&apos;s complement of B). Signed
              addition overflows when equal-sign operands produce a result with
              the opposite sign (equivalently, carry into sign differs from
              carry out).
            </p>
            <ComparisonTable
              caption="Signed binary representations"
              headers={["Method", "Negation", "n-bit range", "Zero"]}
              rows={[
                [
                  "Sign-magnitude",
                  "Flip sign bit",
                  "−(2ⁿ⁻¹−1) to +(2ⁿ⁻¹−1)",
                  "Two",
                ],
                [
                  "1&apos;s complement",
                  "Invert every bit",
                  "−(2ⁿ⁻¹−1) to +(2ⁿ⁻¹−1)",
                  "Two",
                ],
                [
                  "2's complement",
                  "Invert, then add 1",
                  "−2ⁿ⁻¹ to 2ⁿ⁻¹−1",
                  "One",
                ],
              ]}
            />
            <ExamTip>
              For fractional conversion, keep generating digits until the
              fraction becomes zero or the requested precision is reached; some
              fractions repeat.
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <LazyVisualizer
              title="Place values and conversion"
              steps={[
                {
                  description: "Expand each digit using powers of its radix.",
                  content: <p>(101.1)₂ = 1×2² + 0×2¹ + 1×2⁰ + 1×2⁻¹ = 5.5₁₀</p>,
                },
                {
                  description:
                    "For decimal integers, divide repeatedly by the target radix.",
                  content: (
                    <p>
                      45 ÷ 2 gives remainder 1; continue with each quotient.
                    </p>
                  ),
                },
                {
                  description: "Read remainders from last to first.",
                  content: <p>45₁₀ = 101101₂</p>,
                },
              ]}
            />
            <RadixPlayground />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="Convert (2D.8)₁₆ to decimal and represent −13 in 8-bit two's complement."
            steps={[
              "2×16¹ + 13×16⁰ + 8×16⁻¹ = 32 + 13 + 0.5.",
              "13₁₀ = 00001101₂ in 8 bits.",
              "Invert: 11110010; add 1: 11110011.",
            ]}
            answer="(2D.8)₁₆ = 45.5₁₀; −13 = 11110011₂. Range check: −128…127."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question: "In 8-bit two&apos;s complement, what is −5?",
              options: ["11111011", "11111010", "10000101", "00000101"],
              correctIndex: 0,
              hint: "Invert 00000101, then add 1.",
              explanation:
                "Inverting gives 11111010; adding one gives 11111011.",
            }}
          />
        ),
      }}
    />
  );
}
