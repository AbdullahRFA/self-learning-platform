export type Truth = boolean;
type Token = "!" | "&" | "|" | "^" | "->" | "<->" | "(" | ")" | "p" | "q" | "r";

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < source.length) {
    const char = source[i] ?? "";
    if (/\s/.test(char)) { i += 1; continue; }
    const operator = ["<->", "->"].find((candidate) => source.startsWith(candidate, i));
    if (operator) { tokens.push(operator as Token); i += operator.length; continue; }
    if (["!", "&", "|", "^", "(", ")", "p", "q", "r"].includes(char)) { tokens.push(char as Token); i += 1; continue; }
    throw new Error(`Unexpected character at position ${i + 1}. Use p, q, r, !, &, |, ^, ->, <-> and parentheses.`);
  }
  return tokens;
}

export function evaluateProposition(source: string, values: Record<"p" | "q" | "r", Truth>): Truth {
  const tokens = tokenize(source);
  let position = 0;
  const peek = () => tokens[position];
  const take = (expected: Token) => { if (peek() !== expected) throw new Error(`Expected ${expected}.`); position += 1; };
  function atom(): Truth {
    if (peek() === "!") { take("!"); return !atom(); }
    if (peek() === "(") { take("("); const value = biconditional(); take(")"); return value; }
    const variable = peek();
    if (variable === "p" || variable === "q" || variable === "r") { position += 1; return values[variable]; }
    throw new Error("Expected p, q, r, !, or a parenthesized expression.");
  }
  function conjunction(): Truth { let value = atom(); while (peek() === "&") { take("&"); const right = atom(); value = value && right; } return value; }
  function exclusiveOr(): Truth { let value = conjunction(); while (peek() === "^") { take("^"); value = value !== conjunction(); } return value; }
  function disjunction(): Truth { let value = exclusiveOr(); while (peek() === "|") { take("|"); const right = exclusiveOr(); value = value || right; } return value; }
  function implication(): Truth { const left = disjunction(); if (peek() === "->") { take("->"); const right = implication(); return !left || right; } return left; }
  function biconditional(): Truth { let value = implication(); while (peek() === "<->") { take("<->"); value = value === implication(); } return value; }
  if (!tokens.length) throw new Error("Enter a proposition using p, q, or r.");
  const result = biconditional();
  if (position !== tokens.length) throw new Error("Unexpected token. Check operator order and parentheses.");
  return result;
}

export function truthTable(source: string) {
  const variables = (["p", "q", "r"] as const).filter((name) => new RegExp(`\\b${name}\\b`).test(source));
  if (variables.length === 0) throw new Error("Use at least one variable: p, q, or r.");
  return Array.from({ length: 2 ** variables.length }, (_, row) => {
    const values = { p: false, q: false, r: false };
    variables.forEach((name, index) => { values[name] = (row & (1 << (variables.length - index - 1))) === 0; });
    return { values, result: evaluateProposition(source, values) };
  });
}
