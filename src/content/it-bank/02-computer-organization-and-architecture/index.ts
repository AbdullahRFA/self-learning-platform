import ComputerArchitectureLesson from "./2-1-computer-architecture";
import RegistersLesson from "./2-2-registers-in-computer-architecture";
import PipeliningLesson from "./2-3-pipelining";
import DataHazardsLesson from "./2-4-data-hazards";
import InterruptsLesson from "./2-5-interrupts";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = true;
export const lessons = {
  "2-1-computer-architecture": ComputerArchitectureLesson,
  "2-2-registers-in-computer-architecture": RegistersLesson,
  "2-3-pipelining": PipeliningLesson,
  "2-4-data-hazards": DataHazardsLesson,
  "2-5-interrupts": InterruptsLesson,
};

export { mcqs, written };
