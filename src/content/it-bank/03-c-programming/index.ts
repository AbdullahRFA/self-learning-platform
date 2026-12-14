import IntroductionLesson from "./3-1-introduction";
import KeywordsLesson from "./3-2-keywords";
import VariableLesson from "./3-3-variable";
import DataTypesLesson from "./3-4-data-types";
import OperatorsLesson from "./3-5-operators";
import ProgrammingErrorsLesson from "./3-6-programming-errors";
import ConditionalLesson from "./3-7-conditional-operator-in-c";

export const contentComplete = false;
export const lessons = {
  "3-1-introduction": IntroductionLesson,
  "3-2-keywords": KeywordsLesson,
  "3-3-variable": VariableLesson,
  "3-4-data-types": DataTypesLesson,
  "3-5-operators": OperatorsLesson,
  "3-6-programming-errors": ProgrammingErrorsLesson,
  "3-7-conditional-operator-in-c": ConditionalLesson,
};

const topics = [
  "3-1-introduction",
  "3-2-keywords",
  "3-3-variable",
  "3-4-data-types",
  "3-5-operators",
  "3-6-programming-errors",
  "3-7-conditional-operator-in-c",
] as const;

const questions = [
  ["Which stage resolves external function definitions?", ["Preprocessing", "Compilation", "Linking", "Execution"], 2, "The linker combines object files and libraries and resolves external symbols."],
  ["What does printf return on successful output?", ["Bytes in memory", "Characters written", "Zero always", "Number of arguments"], 1, "printf returns the number of characters transmitted, excluding the terminating null character."],
  ["What does scanf return?", ["Number of assignments", "Number of format characters", "Input buffer size", "Always EOF"], 0, "scanf reports successful assignments, or EOF on an early input failure."],
  ["Which function reads a bounded line into a character array?", ["gets", "fgets", "putchar", "printf"], 1, "fgets takes a maximum size and null-terminates the array when successful."],
  ["Which format specifier prints an unsigned int?", ["%d", "%u", "%f", "%c"], 1, "%u is the conversion specifier for unsigned int."],
  ["How many keywords are in the classic ANSI C (C89) set?", ["28", "30", "32", "36"], 2, "The C89 keyword set contains 32 reserved words."],
  ["Which is a storage-class specifier in C89?", ["typedef", "register", "sizeof", "volatile"], 1, "register is one of auto, extern, register, and static storage-class specifiers."],
  ["What does typedef do?", ["Creates an alias for a type", "Allocates storage", "Declares a loop", "Makes an object volatile"], 0, "typedef declares a synonym for a type name."],
  ["What is the role of volatile?", ["Guarantees thread atomicity", "Signals externally observable changes", "Makes an object constant", "Places data in ROM"], 1, "volatile tells the implementation that accesses may be affected externally; it does not ensure atomicity."],
  ["What is the type of sizeof result?", ["int", "unsigned long", "size_t", "ptrdiff_t"], 2, "sizeof produces a value of type size_t."],
  ["What is the default initial value of an uninitialized static local object?", ["Indeterminate", "Zero", "One", "Implementation-defined nonzero"], 1, "Objects with static storage duration are zero-initialized."],
  ["What happens to a static local value between calls?", ["It resets", "It retains its value", "It becomes indeterminate", "It is copied to a new object"], 1, "A static local has program-long storage duration."],
  ["In C, which scope applies to labels?", ["Block", "File", "Function", "Prototype"], 2, "Labels have function scope, unlike ordinary local variables."],
  ["What is true of an uninitialized automatic int?", ["It is zero", "It is indeterminate", "It is -1", "It is implementation-defined"], 1, "An automatic object without an initializer has an indeterminate value."],
  ["What does extern commonly declare?", ["A definition in another translation unit", "A block-only label", "A constant expression", "An automatic array"], 0, "extern can declare an externally linked object defined elsewhere."],
  ["How many bits are guaranteed for a byte in C?", ["Exactly 8", "At least 8", "Exactly 16", "At least 32"], 1, "A C byte is CHAR_BIT bits, and CHAR_BIT is at least 8."],
  ["What happens on signed integer overflow?", ["Guaranteed wraparound", "Undefined behavior", "Saturates at maximum", "Converts to unsigned"], 1, "C does not define signed overflow behavior."],
  ["How does unsigned integer arithmetic wrap?", ["Modulo one more than maximum", "At signed minimum", "It is undefined", "It traps"], 0, "Unsigned arithmetic is reduced modulo 2^N for an N-bit unsigned type."],
  ["Why can a structure be larger than its members' sizes added together?", ["It always stores two copies", "Alignment padding", "It includes function code", "It stores member names"], 1, "Implementations may insert padding for member alignment and structure alignment."],
  ["In a union, where do members begin?", ["At separate sequential offsets", "At the same storage location", "Only in registers", "At the end of the object"], 1, "Union members share storage, beginning at the same address."],
  ["Which operator has higher precedence?", ["+", "*", "&&", "="], 1, "Multiplication binds more tightly than addition, logical AND, or assignment."],
  ["What is 2 + 3 * 4?", ["20", "14", "24", "9"], 1, "Multiplication precedes addition: 2 + 12 = 14."],
  ["What does 0 && (1 / 0) evaluate to?", ["Undefined behavior", "0", "1", "Implementation-defined"], 1, "Logical AND short-circuits when its left operand is zero; the division is not evaluated."],
  ["What value does i++ yield?", ["Value before increment", "Value after increment", "Always 1", "Undefined value"], 0, "Postfix increment yields the old value, then increments the object."],
  ["What does precedence determine?", ["Operand evaluation order", "Grouping of operators", "Whether overflow is defined", "Variable lifetime"], 1, "Precedence determines grouping, not generally the order in which operands are evaluated."],
  ["A missing closing parenthesis is usually which error?", ["Logical", "Syntax", "Linker", "Runtime"], 1, "It violates the grammar and is diagnosed during translation."],
  ["A declared external function has no definition at link time. What error is likely?", ["Syntax", "Linker", "Logical", "Input"], 1, "The linker cannot resolve the external function symbol."],
  ["Which behavior is guaranteed by C for invalid pointer dereference?", ["Segmentation fault", "Program termination", "Undefined behavior", "Zero result"], 2, "Dereferencing an invalid pointer has undefined behavior; a segmentation fault is platform-specific."],
  ["A program runs but computes the wrong average formula. What kind of defect?", ["Syntax", "Linker", "Logical", "Preprocessor"], 2, "The program executes but fails its intended specification, so this is a logical error."],
  ["Integer division by zero in C is", ["Always SIGFPE", "Undefined behavior", "Always zero", "A linker error"], 1, "C does not define a result for integer division by zero."],
  ["To which if does an unmatched else bind?", ["The first preceding if", "The nearest unmatched if", "The outermost if", "The compiler chooses randomly"], 1, "The else associates with the nearest preceding unmatched if."],
  ["Which type is valid for a switch controlling expression?", ["float", "string", "integer or enum", "struct"], 2, "After integer promotions, switch accepts integer types, including enumerations."],
  ["What does switch do when a case has no break?", ["Exits immediately", "Falls through to subsequent statements", "Restarts switch", "Skips the next case"], 1, "Execution continues into following labels unless interrupted, often by break."],
  ["Which loop runs its body at least once?", ["for", "while", "do-while", "None"], 2, "do-while checks its condition after executing the body."],
  ["What does continue do in a loop?", ["Exits the loop", "Skips to the next iteration", "Exits the function", "Repeats the current statement"], 1, "continue transfers control to the next iteration's continuation/test."],
] as const;

export const mcqs = questions.map(([question, options, correctIndex, explanation], index) => ({
  id: `03-mcq-${String(index + 1).padStart(3, "0")}`,
  subtopicSlug: topics[Math.floor(index / 5)]!,
  question,
  options: [...options],
  correctIndex,
  explanation,
  difficulty: index % 5 === 4 ? "medium" as const : "easy" as const,
}));

export const written = [
  {
    id: "03-wr-01",
    subtopicSlug: "3-1-introduction",
    marks: 5 as const,
    question: "Trace the four translation stages of a C source file and explain what printf and scanf return.",
    modelAnswer: "Preprocessing handles directives and macros; compilation translates the preprocessed C; assembly creates object code; linking combines object files and libraries into an executable. printf returns the number of characters written (negative on output error). scanf returns the number of successful assignments, or EOF if input fails before the first conversion.",
    rubric: [{ criterion: "Four stages in correct order", points: 3 }, { criterion: "printf return", points: 1 }, { criterion: "scanf return", points: 1 }],
  },
  {
    id: "03-wr-02",
    subtopicSlug: "3-3-variable",
    marks: 5 as const,
    question: "Compare automatic and static local variables by initialization, scope and lifetime, and trace a static counter called twice.",
    modelAnswer: "An automatic local has block scope, automatic storage duration and an indeterminate initial value when not initialized. A static local also has block scope, but static storage duration and zero initialization; its value persists between calls. A counter incremented on two calls prints 1 then 2.",
    rubric: [{ criterion: "Automatic variable properties", points: 2 }, { criterion: "Static local properties", points: 2 }, { criterion: "Correct call trace", points: 1 }],
  },
];
