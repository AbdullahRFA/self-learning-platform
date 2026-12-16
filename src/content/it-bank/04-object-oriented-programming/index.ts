import OopFeaturesLesson from "./4-1-oop-features";
import PointerReferenceLesson from "./4-2-pointer-and-reference";
import CppOutputLesson from "./4-3-output-problems-cpp";
import CppProgrammingLesson from "./4-4-programming-problems-cpp";
import JavaProgrammingLesson from "./4-5-java-programming";
import JavaOutputLesson from "./4-6-java-output-programs";
import JavaProgramsLesson from "./4-7-some-java-programs";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = true;
export const lessons = {
  "4-1-oop-features": OopFeaturesLesson,
  "4-2-pointer-and-reference": PointerReferenceLesson,
  "4-3-output-problems-cpp": CppOutputLesson,
  "4-4-programming-problems-cpp": CppProgrammingLesson,
  "4-5-java-programming": JavaProgrammingLesson,
  "4-6-java-output-programs": JavaOutputLesson,
  "4-7-some-java-programs": JavaProgramsLesson,
};

export { mcqs, written };
