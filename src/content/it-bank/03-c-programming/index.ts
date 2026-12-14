import IntroductionLesson from "./3-1-introduction";
import KeywordsLesson from "./3-2-keywords";
import VariableLesson from "./3-3-variable";
import DataTypesLesson from "./3-4-data-types";
import OperatorsLesson from "./3-5-operators";
import ProgrammingErrorsLesson from "./3-6-programming-errors";
import ConditionalLesson from "./3-7-conditional-operator-in-c";
import ParameterPassingLesson from "./3-8-parameter-passing";
import RecursionLesson from "./3-9-recursion";
import CArrayLesson from "./3-10-c-array";
import COutputProblemsLesson from "./3-11-c-output-problems";
import DetermineErrorLesson from "./3-12-determine-error";
import ProgrammingProblemLesson from "./3-13-c-programming-problem-and-solve";

export const contentComplete = true;
export const lessons = {
  "3-1-introduction": IntroductionLesson,
  "3-2-keywords": KeywordsLesson,
  "3-3-variable": VariableLesson,
  "3-4-data-types": DataTypesLesson,
  "3-5-operators": OperatorsLesson,
  "3-6-programming-errors": ProgrammingErrorsLesson,
  "3-7-conditional-operator-in-c": ConditionalLesson,
  "3-8-parameter-passing": ParameterPassingLesson,
  "3-9-recursion": RecursionLesson,
  "3-10-c-array": CArrayLesson,
  "3-11-c-output-problems": COutputProblemsLesson,
  "3-12-determine-error": DetermineErrorLesson,
  "3-13-c-programming-problem-and-solve": ProgrammingProblemLesson,
};

const topics = [
  "3-1-introduction",
  "3-2-keywords",
  "3-3-variable",
  "3-4-data-types",
  "3-5-operators",
  "3-6-programming-errors",
  "3-7-conditional-operator-in-c",
  "3-8-parameter-passing",
  "3-9-recursion",
  "3-10-c-array",
  "3-11-c-output-problems",
  "3-12-determine-error",
  "3-13-c-programming-problem-and-solve",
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
  ["How does a C function modify a caller's int directly?", ["Pass the int by reference", "Pass a pointer to the int", "Declare the parameter const", "Use a prototype only"], 1, "C passes arguments by value; a pointer value lets the function access and modify the designated caller object."],
  ["What does a function prototype primarily provide?", ["A function body", "A declaration of return and parameter types", "A stack frame", "A runtime address"], 1, "A prototype declares the function type so calls can be checked before its definition is seen."],
  ["What is true of an array function parameter written int a[]?", ["The whole array is copied", "It is adjusted to int *", "It is a variable length object", "It is always const"], 1, "An array parameter declaration is adjusted to a pointer parameter."],
  ["What is an activation record commonly associated with?", ["One active function call", "A source file", "A macro", "A struct tag"], 0, "An activation record (stack frame) holds call-specific state, though its exact layout is implementation-specific."],
  ["Why does swap(int a, int b) fail to swap caller variables?", ["int cannot be returned", "Parameters are copies", "C has no assignment", "The compiler reorders calls"], 1, "Scalar arguments are passed by value, so changes to parameters do not affect caller objects."],
  ["What is essential for a recursive function to terminate?", ["A global variable", "A reachable base case and progress", "A static parameter", "A loop"], 1, "Recursive cases must move toward a base case that returns without another call."],
  ["Does C require tail-recursion optimization?", ["Yes, always", "Only for int returns", "No", "Only in C11"], 2, "Tail-call optimization may occur, but C does not require it."],
  ["How many moves does standard Tower of Hanoi need for n disks?", ["n²", "2ⁿ − 1", "2n", "n!"], 1, "T(n)=2T(n−1)+1 gives T(n)=2ⁿ−1."],
  ["What is gcd(48,18)?", ["2", "3", "6", "18"], 2, "Euclid gives gcd(48,18)=gcd(18,12)=gcd(12,6)=6."],
  ["What is binary search's time complexity on a sorted array?", ["O(1) always", "O(log n)", "O(n²)", "O(2ⁿ)"], 1, "Each step halves the remaining search interval."],
  ["How are a[i] and *(a+i) related in C?", ["Always unrelated", "Equivalent by definition", "Only for 2D arrays", "One is invalid"], 1, "The subscript operation is defined in terms of pointer addition and indirection."],
  ["What is the element offset for a[i][j] in int a[R][C]?", ["j×R+i", "i×C+j", "i+j", "(i+j)×R×C"], 1, "C stores rows contiguously, so the flattened element index is i*C+j."],
  ["What does calloc(n, size) do?", ["Allocates n elements with all bytes zero", "Allocates uninitialized bytes", "Resizes and frees memory", "Copies a string"], 0, "calloc allocates n elements and initializes all allocated bytes to zero."],
  ["What is a dangling pointer?", ["A pointer to a live local", "A pointer whose target lifetime ended", "A null pointer constant", "A pointer to a function"], 1, "A dangling pointer no longer designates a live object, for example after free."],
  ["Which standard string function counts characters before '\0'?", ["strcpy", "strcmp", "strlen", "strcat"], 2, "strlen counts characters before, and not including, the null terminator."],
  ["What risk does strcpy pose when the destination is too small?", ["Memory leak", "Buffer overflow", "Automatic truncation", "Guaranteed diagnostic"], 1, "strcpy does not know destination capacity and may write beyond its bounds."],
  ["How does postfix i++ behave?", ["Increment then yield new value", "Yield old value, then increment", "Increment twice", "Undefined by itself"], 1, "Postfix increment yields the prior value and applies its side effect."],
  ["What does *p++ parse as?", ["(*p)++", "*(p++)", "(*p)+1", "p++ dereferenced later"], 1, "Postfix ++ binds more tightly than unary *, so the expression is *(p++)."],
  ["What does (*p)++ modify?", ["The pointer p", "The pointed-to object", "The next object", "No object"], 1, "Parentheses make postfix increment apply to the pointed-to modifiable object."],
  ["When does 0 && expression skip expression?", ["Never", "When the left operand is zero", "Only if expression is constant", "When the right side is zero"], 1, "Logical AND short-circuits after a false left operand."],
  ["What happens with printf(\"%d %d\", i++, i++)?", ["Always prints consecutive values", "Unspecified but defined", "Undefined behavior", "Compile-time error required"], 2, "The unsequenced modifications of i cause undefined behavior; there is no single defined output."],
  ["A function-local static int without an initializer starts as", ["Indeterminate", "Zero", "One", "Implementation-defined"], 1, "Objects with static storage duration are initialized to zero."],
  ["For a shift count n, which rule applies?", ["n may be negative", "n must be less than promoted left operand width", "n is modulo width", "n must equal zero"], 1, "Negative counts or counts at least the promoted left operand width cause undefined behavior."],
  ["Is right shift of a negative signed value fully portable in C?", ["Yes, always sign-extends", "Yes, always fills zero", "No, it is implementation-defined", "It is a syntax error"], 2, "C makes right shift of a negative signed integer implementation-defined."],
  ["Modifying an object defined with const-qualified type is", ["Always permitted", "Undefined behavior if executed", "Required to wrap", "A linker error"], 1, "An attempt to modify an object defined with const-qualified type has undefined behavior."],
  ["What does a missing break at the end of a switch case cause?", ["Always illegal syntax", "Fall-through", "The switch repeats", "The next case is skipped"], 1, "Without break, execution continues into subsequent statements and labels."],
  ["Using an uninitialized pointer to access an object can cause", ["Guaranteed segmentation fault", "Undefined behavior", "Automatic null initialization", "Compile-time error in all cases"], 1, "An uninitialized pointer has an indeterminate value; accessing through it is undefined behavior."],
  ["For int a[5], which index is out of bounds?", ["0", "4", "5", "1"], 2, "Valid indexes are 0 through 4; index 5 is one past the last element."],
  ["Why is returning the address of an automatic local unsafe?", ["The local becomes static", "Its lifetime ends when the function returns", "Pointers cannot be returned", "It forces a memory leak"], 1, "The local ceases to exist at function return, so the pointer is invalid for later access."],
  ["For a square matrix, what is the trace?", ["Sum of all elements", "Sum of main-diagonal elements", "Product of diagonal elements", "Sum of first row"], 1, "The trace is the sum of elements whose row and column indexes are equal."],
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
  {
    id: "03-wr-03",
    subtopicSlug: "3-9-recursion",
    marks: 10 as const,
    question: "Write a recursive function for the greatest common divisor using Euclid's algorithm. State the base and recursive cases, dry-run gcd(48,18), and explain one limitation of recursion in C.",
    modelAnswer: "unsigned gcd(unsigned a, unsigned b) { return b == 0 ? a : gcd(b, a % b); }. Base case: b==0 returns a. Recursive case: gcd(b,a%b), which reduces the second argument until zero. Trace: (48,18)→(18,12)→(12,6)→(6,0), so result 6. Deep recursion consumes implementation resources and can exhaust available stack; C does not guarantee tail-call optimization.",
    rubric: [{ criterion: "Correct function and types", points: 3 }, { criterion: "Base and recursive cases", points: 2 }, { criterion: "Correct dry run and result", points: 3 }, { criterion: "Valid limitation", points: 2 }],
  },
  {
    id: "03-wr-04",
    subtopicSlug: "3-13-c-programming-problem-and-solve",
    marks: 10 as const,
    question: "Write an algorithm or C program to find the second largest distinct element in an integer array. Dry-run it for [7,2,9,9,5], and state how your solution reports when no distinct second largest exists.",
    modelAnswer: "Scan once, retaining largest and second-largest distinct values plus a found flag. For each value: if greater than largest, shift largest into second and update largest; otherwise if strictly below largest and greater than second (or no second yet), update second and set found. For [7,2,9,9,5], largest becomes 9; duplicate 9 is ignored; 7 becomes second; answer 7. If found remains false, report that no distinct second-largest value exists. Handle empty input separately before reading element zero.",
    rubric: [{ criterion: "Correct distinct-value algorithm", points: 4 }, { criterion: "Appropriate initialization and no-result handling", points: 2 }, { criterion: "Correct dry run and result", points: 2 }, { criterion: "Boundary/input note", points: 2 }],
  },
  {
    id: "03-wr-05",
    subtopicSlug: "3-8-parameter-passing",
    marks: 5 as const,
    question: "Explain why C uses call by value, then give a function prototype and definition that swaps two caller-owned integers using pointers. Trace the call for values 4 and 9.",
    modelAnswer: "C passes each argument value, so a scalar parameter is a copy. A pointer argument is also passed by value, but its copied address still designates the caller's object. Prototype: void swap(int *p, int *q); Definition: void swap(int *p, int *q) { int t=*p; *p=*q; *q=t; }. Calling with swap(&a,&b), where a=4 and b=9, leaves a=9 and b=4.",
    rubric: [{ criterion: "Explain value passing and pointer effect", points: 2 }, { criterion: "Correct prototype and swap body", points: 2 }, { criterion: "Correct trace", points: 1 }],
  },
];
