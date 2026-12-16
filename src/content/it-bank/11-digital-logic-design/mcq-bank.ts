const topics = [
  "11-1-number-system",
  "11-2-binary-codes",
  "11-3-boolean-algebra",
  "11-4-karnaugh-map",
  "11-5-logic-gates",
] as const;

const questions = [
  [
    "What is (101101)₂ in decimal?",
    ["45", "43", "53", "91"],
    0,
    "32+8+4+1=45.",
  ],
  ["What is (17)₈ in decimal?", ["15", "17", "23", "25"], 0, "1×8+7=15."],
  [
    "What is the 8-bit two's-complement representation of −5?",
    ["11111011", "11111010", "10000101", "00000101"],
    0,
    "Invert 00000101 and add one to obtain 11111011.",
  ],
  [
    "When does signed two's-complement addition overflow?",
    [
      "Equal-sign operands produce an opposite-sign result",
      "Different-sign operands produce any result",
      "There is a carry out of the sign bit",
      "The result is zero",
    ],
    0,
    "Overflow is detected when equal-sign operands yield a result with the other sign.",
  ],
  [
    "How many zeros are represented in sign-magnitude?",
    ["Two", "One", "Four", "None"],
    0,
    "Positive and negative zero have distinct encodings.",
  ],
  [
    "How is decimal 47 represented in 8421 BCD?",
    ["0100 0111", "0010 1111", "101111", "0100 1000"],
    0,
    "Encode each decimal digit separately: 4 then 7.",
  ],
  [
    "Which property characterizes Gray code sequence neighbors?",
    [
      "They differ in one bit",
      "They differ in every bit",
      "They use decimal weights",
      "They always begin with 00",
    ],
    0,
    "Gray code changes one bit between consecutive code words.",
  ],
  [
    "What is the Gray code of binary 1011?",
    ["1110", "1101", "1010", "0100"],
    0,
    "Copy 1, then adjacent XORs give 1,1,0.",
  ],
  [
    "What is Excess-3 for decimal digit 4?",
    ["0111", "0100", "1000", "0011"],
    0,
    "Add three: 4+3=7, encoded as 0111.",
  ],
  [
    "Which statement about UTF-8 is correct?",
    [
      "It uses one to four bytes per Unicode code point",
      "It is identical to ASCII for every character",
      "It always uses 16 bits",
      "Unicode is an encoding used by UTF-8",
    ],
    0,
    "UTF-8 encodes Unicode code points using one to four bytes.",
  ],
  [
    "Which law states A+AB=A?",
    ["Absorption", "Associative", "Distributive", "Null"],
    0,
    "A absorbs the additional AB term.",
  ],
  ["Simplify A(B+B̅).", ["A", "B", "AB", "1"], 0, "B+B̅=1 and A·1=A."],
  [
    "By De Morgan, (AB)̅ equals",
    ["A̅+B̅", "A̅B̅", "A+B", "AB"],
    0,
    "The complement of a product is the sum of complements.",
  ],
  [
    "A canonical SOP is formed from rows where the function is",
    ["1", "0", "don't-care only", "undefined"],
    0,
    "SOP canonical form ORs the minterms for all output-one rows.",
  ],
  [
    "What is the canonical POS for a function that is zero only at input row 00?",
    ["ΠM(0)", "Σm(0)", "ΠM(1)", "Σm(1)"],
    0,
    "POS includes maxterms for rows where the function is zero.",
  ],
  [
    "What is the valid number of cells in a K-map group?",
    ["Four", "Six", "Three", "Five"],
    0,
    "Groups must have a power-of-two number of adjacent cells.",
  ],
  [
    "In a 3-variable K-map, how many cells are present?",
    ["8", "6", "4", "16"],
    0,
    "A map has 2³=8 cells.",
  ],
  [
    "What does a K-map don't-care X allow the designer to do?",
    [
      "Treat it as 0 or 1 when useful",
      "It must always be grouped as 1",
      "It is always an invalid input",
      "It must be omitted from the truth table",
    ],
    0,
    "Choose either value if it helps simplify; it need not be covered.",
  ],
  [
    "Which cells are adjacent by wrap-around in a K-map?",
    [
      "Cells across opposite edges",
      "Only diagonal cells",
      "Only the four corners",
      "No edge cells",
    ],
    0,
    "The Gray-coded map wraps across opposite boundaries.",
  ],
  [
    "Two overlapping K-map groups are",
    [
      "Allowed when they simplify coverage",
      "Always invalid",
      "Allowed only for don't-cares",
      "Required to be disjoint",
    ],
    0,
    "Overlapping groups may reduce the expression while covering required minterms.",
  ],
  [
    "Which gate is 1 only for unequal inputs?",
    ["XOR", "XNOR", "AND", "NOR"],
    0,
    "XOR detects differing input values.",
  ],
  [
    "A NAND gate is equivalent to",
    ["NOT(AND)", "NOT(OR)", "AND only", "XOR"],
    0,
    "NAND complements the AND output.",
  ],
  [
    "Which gate alone can implement any Boolean function?",
    ["NOR", "XOR", "AND", "XNOR"],
    0,
    "NOR, like NAND, is functionally complete.",
  ],
  [
    "Using NAND gates, how can A be inverted?",
    ["A NAND A", "A NAND 0", "A NAND 1", "A AND A"],
    0,
    "A NAND A = (A·A)̅ = A̅.",
  ],
  [
    "What is the output of XNOR when A=1 and B=1?",
    ["1", "0", "Undefined", "Depends on carry"],
    0,
    "XNOR is 1 when its inputs match.",
  ],
] as const;

export const mcqs = questions.map(
  ([question, options, correctIndex, explanation], index) => ({
    id: `11-mcq-${String(index + 1).padStart(3, "0")}`,
    subtopicSlug: topics[Math.floor(index / 5)]!,
    question,
    options: [...options],
    correctIndex,
    explanation,
    difficulty: index % 5 === 3 ? ("medium" as const) : ("easy" as const),
  }),
);
