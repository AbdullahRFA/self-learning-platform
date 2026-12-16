import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { GrayCodePlayground } from "./visualizers";

export default function BinaryCodesLesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Binary code">
              A binary code assigns bit patterns to numbers, symbols, or
              instructions. A weighted code assigns each bit position a fixed
              numeric weight.
            </Definition>
            <p>
              8421 BCD encodes each decimal digit independently in four bits; it
              is not ordinary binary for the whole number. Excess-3 is a
              non-weighted decimal code formed by adding 3 to a decimal digit
              and encoding the result in four-bit binary. Gray code is
              non-weighted and adjacent sequence values differ in one bit,
              reducing transition ambiguity. Binary-to-Gray: copy the most
              significant bit, then XOR each pair of adjacent binary bits.
              Gray-to-binary: copy the most significant bit, then cumulatively
              XOR the previous binary bit with the next Gray bit.
            </p>
            <ComparisonTable
              caption="Character encoding"
              headers={["Code", "Purpose", "Key property"]}
              rows={[
                [
                  "ASCII",
                  "Basic Latin characters and controls",
                  "7-bit standard; often stored in an 8-bit byte",
                ],
                [
                  "Unicode",
                  "Universal character repertoire",
                  "Code points represented by encodings such as UTF-8/UTF-16",
                ],
                [
                  "UTF-8",
                  "Unicode encoding",
                  "Variable 1–4 bytes; ASCII-compatible",
                ],
                [
                  "UTF-16",
                  "Unicode encoding",
                  "One or two 16-bit code units; supplementary points use surrogate pairs",
                ],
              ]}
            />
            <ExamTip>
              Unicode is the character standard; UTF-8 and UTF-16 are encodings.
              BCD stores decimal digits separately, so 59₁₀ is 0101 1001 in BCD,
              not 111011₂.
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <LazyVisualizer
              title="Gray-code conversion"
              steps={[
                {
                  description: "Copy the binary most significant bit.",
                  content: <p>Binary 1011 → Gray starts with 1.</p>,
                },
                {
                  description: "XOR each neighboring pair of binary bits.",
                  content: <p>1⊕0=1, 0⊕1=1, 1⊕1=0.</p>,
                },
                {
                  description: "Join the bits.",
                  content: <p>Gray code = 1110</p>,
                },
              ]}
            />
            <GrayCodePlayground />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="Encode decimal 59 as 8421 BCD and Excess-3."
            steps={[
              "BCD: encode 5 as 0101 and 9 as 1001.",
              "Excess-3: add 3 to each digit: 8 and 12.",
              "Encode each as 4-bit binary: 1000 and 1100.",
            ]}
            answer="BCD 0101 1001; Excess-3 1000 1100."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question: "What is the Gray code for binary 1101?",
              options: ["1011", "1111", "1100", "1001"],
              correctIndex: 0,
              hint: "Keep the leading 1, then XOR adjacent binary bits.",
              explanation: "Copy 1; 1⊕1=0; 1⊕0=1; 0⊕1=1, giving 1011.",
            }}
          />
        ),
      }}
    />
  );
}
