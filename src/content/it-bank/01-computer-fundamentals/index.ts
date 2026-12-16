import ComputerGenerationLesson from "./1-1-computer-generation-and-types";
import CpuLesson from "./1-2-central-processing-unit";
import MemoryLesson from "./1-3-computer-memory";
import HardwareLesson from "./1-4-computer-hardware-component";
import SoftwareLesson from "./1-5-computer-software";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = false;
export const lessons = {
  "1-1-computer-generation-and-types": ComputerGenerationLesson,
  "1-2-central-processing-unit": CpuLesson,
  "1-3-computer-memory": MemoryLesson,
  "1-4-computer-hardware-component": HardwareLesson,
  "1-5-computer-software": SoftwareLesson,
};
export { mcqs, written };
