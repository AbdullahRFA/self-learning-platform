import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { CodeBlock } from "../../../components/lesson/code-block";
import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function KeyboardShortcutsLesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Bash terminal shortcut">
              A key combination interpreted by the terminal driver, Bash, or Bash&apos;s Readline line editor. Its effect depends on whether a foreground program is running or the shell is accepting input.
            </Definition>
            <ComparisonTable
              caption="Common interactive Bash shortcuts"
              headers={["Shortcut", "Usual action", "Important context"]}
              rows={[
                ["Ctrl + C", "Send SIGINT to the foreground process group.", "Often interrupts a running command; at a prompt, Readline usually cancels the current input line."],
                ["Ctrl + Z", "Send SIGTSTP to the foreground process group.", "Usually suspends a job; `fg` resumes it in foreground and `bg` resumes it in background."],
                ["Ctrl + D", "Send the terminal's EOF character to the current reader.", "At an empty interactive Bash prompt, EOF normally exits the shell; it is not a signal."],
                ["Ctrl + L", "Clear/redraw the terminal display.", "Does not terminate a program or erase its files."],
                ["Ctrl + R", "Search backward through shell history incrementally.", "Type more text to refine; press Enter to run the displayed command or Ctrl + G to cancel search."],
                ["Ctrl + A", "Move the cursor to the start of the current input line.", "Readline editing action."],
                ["Ctrl + E", "Move the cursor to the end of the current input line.", "Readline editing action."],
              ]}
            />
            <p><strong>Signal vs. line editing.</strong> Ctrl + C and Ctrl + Z commonly map to terminal interrupt and suspend characters, which cause SIGINT and SIGTSTP to be sent to the foreground process group. Ctrl + D is an EOF character, not a signal. Ctrl + L, Ctrl + R, Ctrl + A and Ctrl + E are normally Readline editing actions in an interactive Bash session. Terminal or Readline configuration can change these bindings.</p>
            <ExamTip>Ctrl + C requests interruption; Ctrl + Z suspends. Neither is the same as Ctrl + D, which indicates end-of-input.</ExamTip>
            <p className="text-sm text-muted">These are the default interactive Bash/Readline bindings; see the <a className="text-accent underline" href="https://www.gnu.org/software/bash/manual/html_node/Command-Line-Editing.html">Bash Reference Manual: Command Line Editing</a>. A user configuration can change bindings.</p>
          </>
        ),
        visualize: (
          <LazyVisualizer
            title="What a shortcut does at the Bash prompt"
            steps={[
              { description: "Ctrl + A moves the cursor to the beginning of the current command line.", content: <p className="font-mono">|grep error app.log</p> },
              { description: "Ctrl + E moves the cursor to the end of the current command line.", content: <p className="font-mono">grep error app.log|</p> },
              { description: "Ctrl + R starts reverse incremental search through command history.", content: <p className="font-mono">(reverse-i-search)`grep&apos;: grep -i error app.log</p> },
              { description: "Ctrl + C sends SIGINT to the current foreground job; Ctrl + Z sends SIGTSTP.", content: <p>running command → interrupt (SIGINT) or suspend (SIGTSTP)</p> },
              { description: "Ctrl + D sends EOF to the current input reader; an empty Bash prompt normally exits.", content: <p>empty prompt + EOF → shell exits</p> },
            ]}
          />
        ),
        workedExamples: (
          <>
            <WorkedExample
              problem="At a Bash prompt, the line is `grep error app.log`, and the cursor is between `error` and `app.log`. You want to append ` | sort` to the line. Which shortcut moves the cursor to the end before you type the suffix?"
              steps={[
                "Press Ctrl + E to move the cursor to the end of the current input line.",
                "Type ` | sort` after the existing command.",
                "Press Enter to submit the edited line to Bash.",
              ]}
              answer="Ctrl + E moves to the end; the edited command is `grep error app.log | sort`. Ctrl + A would move to the beginning instead."
            />
            <CodeBlock code={'$ grep error app.log\n^A moves cursor to start\n^E moves cursor to end\n^R searches prior commands'} language="text" />
          </>
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question: "Which statement about Ctrl + D at an interactive Bash prompt is correct?",
              options: ["It sends SIGKILL to Bash.", "It sends an EOF character; at an empty prompt Bash normally exits.", "It always suspends the foreground job with SIGTSTP.", "It clears the terminal display."],
              correctIndex: 1,
              hint: "Think of end-of-input rather than a process signal or screen operation.",
              explanation: "Ctrl + D is the terminal EOF character. At an empty interactive Bash prompt, the shell normally receives EOF and exits; a program reading input may instead handle EOF itself.",
            }}
          />
        ),
      }}
    />
  );
}
