import ComputerGenerationLesson from "./1-1-computer-generation-and-types";
import CpuLesson from "./1-2-central-processing-unit";
import MemoryLesson from "./1-3-computer-memory";
import HardwareLesson from "./1-4-computer-hardware-component";
import SoftwareLesson from "./1-5-computer-software";
import ComputerVirusLesson from "./1-6-computer-virus";
import FileSystemLesson from "./1-7-file-system";
import ComputerBusLesson from "./1-8-computer-bus";
import KeyboardShortcutLesson from "./1-9-computer-keyboard-shortcut-keys";
import MicrosoftExcelLesson from "./1-10-microsoft-excel";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = true;
export const lessons = {
  "1-1-computer-generation-and-types": ComputerGenerationLesson,
  "1-2-central-processing-unit": CpuLesson,
  "1-3-computer-memory": MemoryLesson,
  "1-4-computer-hardware-component": HardwareLesson,
  "1-5-computer-software": SoftwareLesson,
  "1-6-computer-virus": ComputerVirusLesson,
  "1-7-file-system": FileSystemLesson,
  "1-8-computer-bus": ComputerBusLesson,
  "1-9-computer-keyboard-shortcut-keys": KeyboardShortcutLesson,
  "1-10-microsoft-excel": MicrosoftExcelLesson,
};
export { mcqs, written };
