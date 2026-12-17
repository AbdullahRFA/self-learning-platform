export const written = [
  {
    id: "25-wr-01",
    subtopicSlug: "25-1-artificial-intelligence",
    marks: 5,
    question:
      "Compare BFS, DFS and uniform-cost search. State one property of each.",
    modelAnswer:
      "BFS expands shallowest nodes first and is complete for finite branching; with equal step cost it is optimal. DFS expands deepest first, uses less memory, but is not generally optimal and may fail on infinite paths. Uniform-cost expands least accumulated path cost and is optimal for positive costs.",
    rubric: [
      { criterion: "Accurate BFS ordering and property", points: 2 },
      { criterion: "Accurate DFS ordering and limitation", points: 1 },
      { criterion: "Uniform-cost ordering and property", points: 2 },
    ],
  },
  {
    id: "25-wr-02",
    subtopicSlug: "25-2-neural-network",
    marks: 5,
    question:
      "Explain a perceptron and the role of backpropagation and gradient descent.",
    modelAnswer:
      "A perceptron calculates z=Σwᵢxᵢ+b and applies an activation function. Weights scale feature contributions and bias shifts the threshold. Backpropagation uses the chain rule to compute loss gradients through layers. Gradient descent updates parameters opposite the gradient, scaled by a learning rate.",
    rubric: [
      { criterion: "Weighted sum, bias, activation", points: 2 },
      { criterion: "Backpropagation computes gradients", points: 1 },
      { criterion: "Gradient descent update explained", points: 2 },
    ],
  },
  {
    id: "25-wr-03",
    subtopicSlug: "25-1-artificial-intelligence",
    marks: 10,
    question:
      "Using TP=36, FP=4, FN=9 and TN=51, calculate precision, recall and F1; interpret precision and recall.",
    modelAnswer:
      "Precision=TP/(TP+FP)=36/40=0.90. Recall=TP/(TP+FN)=36/45=0.80. F1=2PR/(P+R)=2(0.9)(0.8)/1.7≈0.8471. Precision says 90% of predicted positives are correct; recall says 80% of actual positives are found. TN is not directly in these three formulas.",
    rubric: [
      { criterion: "Correct precision formula and value", points: 2 },
      { criterion: "Correct recall formula and value", points: 2 },
      { criterion: "Correct F1 formula and value", points: 3 },
      { criterion: "Interpretation of precision", points: 1 },
      { criterion: "Interpretation of recall and TN role", points: 2 },
    ],
  },
  {
    id: "25-wr-04",
    subtopicSlug: "25-4-agent-and-environment",
    marks: 10,
    question:
      "Apply PEAS to an automated teller machine and classify its environment on any three listed properties.",
    modelAnswer:
      "Performance: accurate, secure, available transactions and short waits. Environment: customer, cash hardware, accounts service and network. Actuators: dispense cash, display prompts, print receipt and retain/eject card. Sensors: card reader, keypad, cash sensors and service replies. An ATM is typically partially observable, stochastic when networks can fail, sequential because each action affects transaction state, dynamic, and mostly discrete.",
    rubric: [
      { criterion: "Performance measure", points: 2 },
      { criterion: "Environment", points: 2 },
      { criterion: "Actuators", points: 2 },
      { criterion: "Sensors", points: 2 },
      {
        criterion: "Three correctly explained environment properties",
        points: 2,
      },
    ],
  },
];
