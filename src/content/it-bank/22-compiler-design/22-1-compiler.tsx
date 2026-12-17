import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function CompilerLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Compiler">A system program that translates a source program into an equivalent target program, while reporting translation errors.</Definition>
      <p><strong>Language processing system:</strong> <code>Source code → Preprocessor → Compiler → Assembler → Linker/Loader → Target machine code</code>. The preprocessor expands directives and macros; the compiler translates a high-level language to assembly or another lower-level representation; the assembler turns assembly into object code; the linker resolves external references and combines object files and libraries; the loader places the executable in memory and starts it. In a traditional native toolchain the final target is executable machine code.</p>
      <ComparisonTable caption="Compiler organization" headers={["Approach", "How it works", "Typical trade-off"]} rows={[["Single-pass", "Analyzes and translates in one main traversal.", "Fast and low-memory, but forward references and global optimization can be harder."], ["Multi-pass", "Traverses intermediate representations in several stages.", "Enables richer analysis and optimization, with more time and intermediate storage."]]} />
      <p>A <strong>cross-compiler</strong> runs on a host platform but emits code for a different target platform, such as compiling on a desktop for an embedded processor. <strong>Bootstrapping</strong> is the process of building a compiler for a language using that same language, often beginning with a simpler compiler or an existing compiler on another host.</p>
      <ExamTip>Keep the roles separate: compiler translates source, assembler translates assembly, linker resolves program parts, and loader prepares execution.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> Each tool consumes one representation and produces the next.</p>
      <LazyVisualizer title="Language processing system" steps={[
        { description: "Begin with source code and preprocessing directives.", content: <p>Source: <code>#define RATE 3</code> and <code>total = RATE * 4;</code></p> },
        { description: "The preprocessor expands directives and includes.", content: <p>Expanded source: <code>total = 3 * 4;</code></p> },
        { description: "The compiler translates the high-level statement.", content: <p>Assembly-like output: load constants, multiply, store <code>total</code>.</p> },
        { description: "The assembler encodes assembly as relocatable object code.", content: <p>Object file: machine instructions plus unresolved symbol records.</p> },
        { description: "The linker resolves symbols; the loader maps the executable into memory.", content: <p>Libraries and object files are linked; the loader prepares execution → target machine code runs.</p> },
      ]} />
    </>,
    workedExamples: <WorkedExample problem="A team writes a C compiler on an x86-64 workstation that emits code for an ARM microcontroller. Identify host, target, and compiler type." steps={["The machine where the compiler executable runs is the host: the x86-64 workstation.", "The architecture for which it emits code is the target: ARM.", "Because host and target differ, it is a cross-compiler."]} answer="Host = x86-64 workstation; target = ARM microcontroller; compiler = cross-compiler." />,
    practice: <SelfCheckMcq item={{ question: "Which component resolves external function references between object files and libraries?", options: ["Preprocessor", "Compiler", "Linker", "Loader"], correctIndex: 2, hint: "It combines separately translated program parts.", explanation: "The linker resolves external symbols and combines object files/libraries. The loader subsequently prepares the executable in memory." }} />,
  }} />;
}
