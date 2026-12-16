import MicroprocessorLesson from "./12-1-microprocessor";
import MicroprocessorClassificationLesson from "./12-2-microprocessor-classification";
import ArchitectureLesson from "./12-3-8085-and-8086-microprocessor";
import AssemblyLanguageLesson from "./12-4-assembly-language";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = true;
export const lessons = {
  "12-1-microprocessor": MicroprocessorLesson,
  "12-2-microprocessor-classification": MicroprocessorClassificationLesson,
  "12-3-8085-and-8086-microprocessor": ArchitectureLesson,
  "12-4-assembly-language": AssemblyLanguageLesson,
};
export { mcqs, written };
