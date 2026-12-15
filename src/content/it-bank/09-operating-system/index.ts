import OperatingSystemLesson from "./9-1-operating-system";
import ProcessLesson from "./9-2-process";
import DeadlockLesson from "./9-3-deadlock";
import VirtualMemoryLesson from "./9-4-virtual-memory";
import PagingLesson from "./9-5-paging";
import RaidLesson from "./9-6-raid-structure";
import DosLesson from "./9-7-dos-operating-system";
import DiskSchedulingLesson from "./9-8-disk-scheduling";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = true;
export const lessons = {
  "9-1-operating-system": OperatingSystemLesson,
  "9-2-process": ProcessLesson,
  "9-3-deadlock": DeadlockLesson,
  "9-4-virtual-memory": VirtualMemoryLesson,
  "9-5-paging": PagingLesson,
  "9-6-raid-structure": RaidLesson,
  "9-7-dos-operating-system": DosLesson,
  "9-8-disk-scheduling": DiskSchedulingLesson,
};
export { mcqs, written };
