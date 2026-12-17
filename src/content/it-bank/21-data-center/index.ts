import DataCenter from "./21-1-data-center";
import VirtualMachine from "./21-2-virtual-machine-vm";
import ShortQuestions from "./21-3-short-questions";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = true;
export const lessons = {
  "21-1-data-center": DataCenter,
  "21-2-virtual-machine-vm": VirtualMachine,
  "21-3-short-questions": ShortQuestions,
};
export { mcqs, written };
