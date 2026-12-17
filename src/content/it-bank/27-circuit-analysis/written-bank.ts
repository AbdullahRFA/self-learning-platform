export const written = [
  {
    id: "27-wr-01", subtopicSlug: "27-1-circuit", marks: 5,
    question: "State KCL and KVL. A 12 V source drives 2 Ω and 4 Ω in series; calculate current and both voltage drops, checking your result.",
    modelAnswer: "KCL states that the algebraic sum of currents at a node is zero. KVL states that the algebraic sum of voltages around a closed loop is zero. The series resistance is 6 Ω, so I = 12/6 = 2 A. Drops are 2×2 = 4 V and 2×4 = 8 V; their sum is 12 V, satisfying KVL.",
    rubric: [{ criterion: "KCL definition", points: 1 }, { criterion: "KVL definition", points: 1 }, { criterion: "Correct current", points: 1 }, { criterion: "Both voltage drops", points: 1 }, { criterion: "KVL check", points: 1 }],
  },
  {
    id: "27-wr-02", subtopicSlug: "27-2-transistor", marks: 5,
    question: "Compare CB, CE, and CC BJT configurations by common terminal and one typical gain or resistance property. Define the Q-point.",
    modelAnswer: "CB has base common, low input resistance, and current gain below one. CE has emitter common and provides both current and voltage gain with phase inversion. CC has collector common, high input and low output resistance, and voltage gain near one. The Q-point is the no-signal DC operating point, usually given by ICQ and VCEQ.",
    rubric: [{ criterion: "CB terminal and property", points: 1 }, { criterion: "CE terminal and property", points: 1 }, { criterion: "CC terminal and property", points: 1 }, { criterion: "Q-point definition", points: 2 }],
  },
  {
    id: "27-wr-03", subtopicSlug: "27-1-circuit", marks: 10,
    question: "Explain nodal and mesh analysis, then find the current in a 3 Ω load supplied by a 12 V Thevenin source with Rth = 1 Ω. State the equivalent Norton source and explain when superposition is valid.",
    modelAnswer: "Nodal analysis assigns a reference node, expresses branch currents using node voltages, and applies KCL to solve for node voltages. Mesh analysis assigns loop currents and applies KVL to planar circuit meshes. With the 3 Ω load, I = Vth/(Rth+RL) = 12/(1+3) = 3 A. The Norton current is In = Vth/Rth = 12 A, in parallel with Rn = 1 Ω. Superposition is valid for linear circuits: activate one independent source at a time, replace other ideal voltage sources by shorts and current sources by opens, then add voltage/current contributions algebraically. It does not directly superpose power.",
    rubric: [{ criterion: "Nodal method correctly described", points: 2 }, { criterion: "Mesh method correctly described and planar condition", points: 2 }, { criterion: "Load current calculation", points: 2 }, { criterion: "Norton equivalent", points: 2 }, { criterion: "Superposition conditions and source deactivation", points: 2 }],
  },
  {
    id: "27-wr-04", subtopicSlug: "27-2-transistor", marks: 10,
    question: "For a CE transistor switch with VCC = 12 V, RC = 1 kΩ, RB = 22 kΩ, β = 100, and VBE ≈ 0.7 V, estimate base current and active-region collector current. Use the load line to explain the actual switching state and distinguish switching from amplification.",
    modelAnswer: "IB = (12−0.7)/22,000 ≈ 0.514 mA. The active estimate is IC = βIB ≈ 51.4 mA. But the load line limits collector current to about VCC/RC = 12 mA near saturation, so the transistor saturates and acts as an ON switch; actual current is load-limited. A transistor used as a switch is driven between cutoff (OFF) and saturation (ON). For amplification it is biased in the active region at a Q-point, and the signal must swing without reaching cutoff or saturation.",
    rubric: [{ criterion: "Base-current equation and value", points: 2 }, { criterion: "Active current estimate", points: 2 }, { criterion: "Load-line current limit", points: 2 }, { criterion: "Correct saturation/switch conclusion", points: 2 }, { criterion: "Switch versus active-region amplifier distinction", points: 2 }],
  },
  {
    id: "27-wr-05", subtopicSlug: "27-3-current", marks: 5,
    question: "An AC sine wave has peak voltage 100 V and frequency 50 Hz. Calculate RMS voltage and peak-to-peak voltage, and define power factor.",
    modelAnswer: "Vrms = Vm/√2 = 100/√2 ≈ 70.71 V. Vpp = 2Vm = 200 V. For sinusoidal AC, power factor is cos φ, where φ is the voltage-current phase difference; it is also real power divided by apparent power.",
    rubric: [{ criterion: "RMS formula", points: 1 }, { criterion: "Correct RMS value", points: 1 }, { criterion: "Correct peak-to-peak value", points: 1 }, { criterion: "Power factor definition", points: 2 }],
  },
  {
    id: "27-wr-06", subtopicSlug: "27-3-current", marks: 10,
    question: "Compare half-wave and full-wave bridge rectifiers. Explain diode bias during conduction, calculate ideal average output and ripple frequency for a 50 Hz, 20 V-peak sine input to a bridge, and describe a Zener regulator.",
    modelAnswer: "A half-wave rectifier passes one input polarity and produces ripple at f. A full-wave bridge uses two conducting diodes on each half-cycle to keep load-current direction the same; ripple frequency is 2f. The conducting diode pair is forward biased while the other pair is reverse biased. Ideal full-wave average output is 2Vm/π = 40/π ≈ 12.73 V, and ripple frequency is 100 Hz. A Zener regulator places a reverse-biased Zener across the load near breakdown and uses a series resistor to limit current. It regulates approximately near VZ only within the specified input, load, and power limits.",
    rubric: [{ criterion: "Half-wave operation and ripple", points: 2 }, { criterion: "Bridge operation and diode conduction", points: 2 }, { criterion: "Average output calculation", points: 2 }, { criterion: "Ripple frequency calculation", points: 1 }, { criterion: "Zener orientation, series resistor, and operating limits", points: 3 }],
  },
];
