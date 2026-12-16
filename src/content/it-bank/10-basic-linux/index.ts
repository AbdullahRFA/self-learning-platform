import LinuxLesson from "./10-1-linux";
import ImportantLinuxCommandsLesson from "./10-2-some-important-linux-commands";
import KeyboardShortcutsLesson from "./10-3-key-board-shortcuts";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = true;
export const lessons = {
  "10-1-linux": LinuxLesson,
  "10-2-some-important-linux-commands": ImportantLinuxCommandsLesson,
  "10-3-key-board-shortcuts": KeyboardShortcutsLesson,
};
export { mcqs, written };
