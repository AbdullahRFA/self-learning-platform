import { TopicLesson } from "./topic-lesson";

export default function IntroductionLesson() {
  return (
    <TopicLesson
      title="C program structure and input/output"
      definition="A C program is a translation unit built from declarations and function definitions; execution begins at main."
      concept={<><p><code>#include</code> asks the preprocessor to include declarations; <code>#define</code> defines a preprocessing macro. Global declarations give file-scope names; <code>main()</code> is the hosted program entry point and conventionally returns an integer status.</p><p>Translation proceeds through preprocessing (directives and macros), compilation (C to assembly or another intermediate form), assembly (object code), and linking (combine object files and libraries). <code>printf</code> returns the number of characters printed, or a negative value on output error. <code>scanf</code> returns the number of input items assigned, or <code>EOF</code> on an input failure before the first conversion.</p><p>Use matching format specifiers: <code>%d</code> int, <code>%f</code> float in printf / pointer to float in scanf, <code>%c</code> character, <code>%s</code> character array, <code>%p</code> void pointer (cast for variadic printf), and <code>%u</code> unsigned int. <code>getchar</code>/<code>putchar</code> handle one character; <code>fgets</code> reads at most size−1 characters and retains a newline when it fits.</p></>}
      headers={["Function", "Purpose", "Important detail"]}
      rows={[["printf", "Formatted output", "Returns printed character count"], ["scanf", "Formatted input", "Returns successful assignments"], ["getchar / putchar", "One character", "Use int to preserve EOF"], ["fgets", "Bounded line input", "NUL terminates; may retain newline"]]}
      diagramTitle="From source file to running program"
      diagram={[{description:"Preprocessor handles directives",content:<p>source.c → expanded source</p>},{description:"Compiler translates C",content:<p>expanded source → assembly</p>},{description:"Assembler creates object code",content:<p>assembly → source.o</p>},{description:"Linker combines objects and libraries",content:<p>source.o + libraries → executable</p>}]}
      problem="A successful printf prints 12 visible characters. What value does it return?"
      steps={["Count characters actually written, including spaces and newline if present.","There are 12 characters, and no output error is stated."]}
      answer="12"
      code={'#include <stdio.h>\nint main(void) {\n    int n = printf("Hello, C!");\n    printf("\\ncount=%d\\n", n);\n    return 0;\n}'}
      cards={[{front:"What does scanf return?",back:"The number of input items successfully assigned, or EOF if input fails before the first conversion."},{front:"Why prefer fgets for a line?",back:"It accepts a size limit, preventing writes beyond the supplied buffer."}]}
      tip={'For scanf("%c"), whitespace is not skipped by default. Use a leading space in the format string when you intend to skip it.'}
    />
  );
}
