import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function CompilerPhasesLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Compiler phase">A logical translation step that analyzes or transforms a program representation and passes results to later steps.</Definition>
      <ComparisonTable caption="Six phases and their main outputs" headers={["Phase", "Main work", "Output"]} rows={[
        ["1. Lexical analysis (scanner)", "Groups characters into tokens. A lexeme is the actual character sequence; a pattern describes token forms, often with regular expressions.", "Token stream, such as identifier, assignment, identifier, plus, identifier."],
        ["2. Syntax analysis (parser)", "Checks token order against a context-free grammar.", "Parse tree or a more compact abstract syntax tree (AST)."],
        ["3. Semantic analysis", "Checks meaning: types, declarations, scope, and compatible operations.", "Annotated tree and diagnostics."],
        ["4. Intermediate-code generation", "Lowers the checked tree to a machine-independent representation.", "Three-address code (TAC), often with temporaries."],
        ["5. Code optimization", "Improves cost while preserving program behavior: constant folding, dead-code elimination, and loop unrolling are examples.", "Optimized intermediate representation."],
        ["6. Target-code generation", "Selects machine instructions and allocates values to registers or memory.", "Assembly or target machine code."],
      ]} />
      <p><strong>Three-address code (TAC)</strong> uses simple instructions with at most one operator on the right, such as <code>t1 = b * c</code>. Temporaries make evaluation order explicit. The front end usually covers lexical, syntax, and semantic analysis; intermediate-code generation and optimization form the middle end; target-code generation is the back end.</p>
      <p>The <strong>symbol table</strong> records identifier information such as name, type, scope, and storage details; several phases consult or update it. The <strong>error handler</strong> reports and, where possible, recovers from lexical, syntax, and semantic errors so useful diagnostics can continue across phases.</p>
      <ExamTip>Token = category; lexeme = actual text; pattern = rule describing valid lexemes. For <code>count42</code>, the lexeme is “count42”, while its token can be IDENTIFIER.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> Front end analyzes meaning, middle end transforms an intermediate form, and back end maps it to a target architecture. The symbol table and error handler support multiple phases.</p>
      <LazyVisualizer title="Compiler phases for total = base + 2 * rate" steps={[
        { description: "Lexical analysis recognizes identifiers, operators, and the integer literal.", content: <p>Characters → <code>ID(total), =, ID(base), +, INT(2), *, ID(rate)</code>. Patterns are rules; lexemes are the matched text.</p> },
        { description: "Syntax analysis checks the expression grammar and builds a tree.", content: <p>AST: <code>Assign(total, Add(base, Multiply(2, rate)))</code>. The tree encodes multiplication before addition.</p> },
        { description: "Semantic analysis checks declarations, scopes, and compatible types.", content: <p>Symbol table lookup: <code>total, base, rate</code>. If their types allow the expression, annotate the AST with types; otherwise report a semantic error.</p> },
        { description: "Intermediate-code generation emits explicit operations.", content: <p><code>t1 = 2 * rate<br />t2 = base + t1<br />total = t2</code></p> },
        { description: "Optimization folds constants, removes dead work, or unrolls a loop when beneficial.", content: <p>For <code>x = 4 * 5 + y</code>, constant folding produces <code>x = 20 + y</code>. Unused assignments may be removed; loop unrolling trades code size for less loop overhead.</p> },
        { description: "Target generation allocates registers and emits machine-specific instructions.", content: <p>Possible target: load <code>rate</code>, multiply by 2, add <code>base</code>, store <code>total</code>. Register choices depend on the target architecture.</p> },
      ]} />
    </>,
    workedExamples: <WorkedExample problem="Generate TAC for total = base + 2 * rate and identify the order of operations." steps={["The parse tree groups multiplication under addition: base + (2 * rate).", "Compute the higher-precedence multiplication into a temporary: t1 = 2 * rate.", "Add base: t2 = base + t1.", "Assign the expression result to the destination: total = t2."]} answer="t1 = 2 * rate; t2 = base + t1; total = t2. Multiplication occurs before addition." />,
    practice: <SelfCheckMcq item={{ question: "Which phase checks whether an identifier is declared in the current scope and whether operand types are compatible?", options: ["Lexical analysis", "Syntax analysis", "Semantic analysis", "Target-code generation"], correctIndex: 2, hint: "This phase checks program meaning beyond grammatical form.", explanation: "Semantic analysis performs scope resolution and type checking, commonly consulting symbol-table information." }} />,
  }} />;
}
