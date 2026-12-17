import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { Formula } from "../../../components/lesson/formula";
import { LazyPerceptronPlayground } from "../../../components/animations/lazy-perceptron-playground";
export default function NeuralNetwork() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Artificial neural network (ANN)">
              A parameterized model of connected units. A perceptron computes a
              weighted sum plus bias, then applies an activation: z=Σwᵢxᵢ+b;
              y=φ(z). Weights set input influence and bias shifts the threshold.
            </Definition>
            <ComparisonTable
              caption="Activations"
              headers={["Function", "Definition", "Common use"]}
              rows={[
                [
                  "Sigmoid",
                  "1/(1+e⁻ᶻ), range (0,1)",
                  "Binary probability output",
                ],
                ["ReLU", "max(0,z)", "Hidden layers; simple positive response"],
                [
                  "Tanh",
                  "(eᶻ−e⁻ᶻ)/(eᶻ+e⁻ᶻ), range (−1,1)",
                  "Zero-centered hidden activation",
                ],
                ["Softmax", "eᶻⁱ/Σⱼeᶻʲ", "Normalized multi-class scores"],
              ]}
            />
            <p>
              <strong>Forward propagation</strong> computes layer outputs. A
              loss measures prediction error. <strong>Backpropagation</strong>{" "}
              applies the chain rule to find loss gradients for parameters;{" "}
              <strong>gradient descent</strong> updates parameters in the
              negative gradient direction:{" "}
              <Formula
                expression={String.raw`w \leftarrow w-\eta\,\partial L/\partial w`}
                label="weight becomes weight minus learning rate times loss gradient"
              />
              . η is the learning rate.
            </p>
            <Definition term="Architectures">
              CNNs use local filters and shared weights, well suited to spatial
              patterns. RNNs carry a recurrent state for sequences. Transformers
              use attention to relate sequence positions and support parallel
              processing during training.
            </Definition>
            <ExamTip>
              Backpropagation computes gradients; gradient descent uses those
              gradients to update weights.
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <p>
              <strong>Diagram:</strong> inputs connect to a weighted sum,
              activation, and output; training sends error gradients backward.
            </p>
            <svg
              role="img"
              aria-label="Neural network forward and backward flow"
              viewBox="0 0 360 110"
              className="w-full max-w-xl border border-border rounded-xl"
            >
              <title>Perceptron diagram</title>
              <text x="10" y="35">
                x₁
              </text>
              <text x="10" y="80">
                x₂
              </text>
              <circle
                cx="130"
                cy="55"
                r="30"
                fill="none"
                stroke="currentColor"
              />
              <text x="110" y="60">
                Σw x+b
              </text>
              <rect
                x="215"
                y="35"
                width="82"
                height="40"
                rx="8"
                fill="none"
                stroke="currentColor"
              />
              <text x="224" y="60">
                activation
              </text>
              <path
                d="M30 35L100 48M30 80L100 62M160 55H215M297 55H345"
                stroke="currentColor"
                fill="none"
              />
              <text x="316" y="45">
                y
              </text>
            </svg>
            <LazyPerceptronPlayground />
            <LazyVisualizer
              title="Perceptron update walkthrough"
              steps={[
                {
                  description: "Inputs are multiplied by weights",
                  content: (
                    <p>
                      Each feature contributes wᵢxᵢ; the bias is added to form
                      z.
                    </p>
                  ),
                },
                {
                  description: "Activation produces a prediction",
                  content: (
                    <p>
                      A threshold activation returns 1 for z ≥ 0 and 0
                      otherwise.
                    </p>
                  ),
                },
                {
                  description: "Compare prediction with target",
                  content: (
                    <p>
                      Error e = target − prediction. For a perceptron, update wᵢ
                      ← wᵢ + ηexᵢ and b ← b + ηe.
                    </p>
                  ),
                },
                {
                  description: "Backpropagate and update",
                  content: (
                    <p>
                      For a general network, chain-rule gradients flow from
                      output toward earlier layers; gradient descent adjusts
                      parameters.
                    </p>
                  ),
                },
              ]}
            />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="A perceptron has w=(0.2,−0.1), b=0, x=(1,1), target=1 and η=0.5. Use threshold z≥0."
            steps={[
              "z=0.2(1)−0.1(1)+0=0.1, so prediction=1.",
              "Error=target−prediction=1−1=0.",
              "Weights and bias do not change on this example.",
            ]}
            answer="Prediction 1; updated w=(0.2,−0.1), b=0."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question: "What does backpropagation compute?",
              options: [
                "The model's input labels",
                "Gradients of loss with respect to parameters",
                "Only the final class name",
                "A random initial weight set",
              ],
              correctIndex: 1,
              hint: "The optimizer needs derivatives to know how parameters affect loss.",
              explanation:
                "Backpropagation applies the chain rule to compute parameter gradients.",
            }}
          />
        ),
      }}
    />
  );
}
