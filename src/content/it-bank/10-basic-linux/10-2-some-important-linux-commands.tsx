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
import { CommandTerminalSimulator, PermissionBitsVisualizer } from "./linux-visualizers";

export default function ImportantLinuxCommandsLesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Command-line utility">
              A program invoked from a shell prompt with a command name, options and operands. An option changes behavior; an operand identifies the file, process, host or other target.
            </Definition>
            <ComparisonTable
              caption="Files, directories and ownership"
              headers={["Command", "Purpose / option meaning", "Example"]}
              rows={[
                ["ls -la", "List all entries, including hidden names, in long format.", "ls -la /home/learner"],
                ["cd DIR · pwd", "Change directory · print working directory.", "cd /var/log; pwd"],
                ["mkdir DIR", "Create a directory; `-p` also creates missing parents.", "mkdir -p project/src"],
                ["rm -rf PATH", "Remove recursively and force without prompting (for example, nonexistent targets are ignored); check the path carefully.", "Do not point at an unintended path."],
                ["cp SRC DEST", "Copy files; `-r` copies a directory tree.", "cp notes.txt backup.txt"],
                ["mv SRC DEST", "Move or rename a path.", "mv old.txt archive/"],
                ["cat FILE", "Write file contents to standard output; also concatenate files.", "cat notes.txt"],
                ["grep PATTERN FILE", "Print lines matching a pattern; `-i` ignores case.", "grep -i error app.log"],
                ["find PATH EXPR", "Walk a directory tree and evaluate tests/actions.", "find . -name '*.log'"],
                ["chmod MODE FILE", "Change permission bits; mode can be octal or symbolic.", "chmod 755 script.sh"],
                ["chown OWNER FILE", "Change file owner; `OWNER:GROUP` can set both.", "sudo chown samira:staff report.txt"],
              ]}
            />
            <p><strong>Permission arithmetic.</strong> Each class digit is the sum of read = 4, write = 2 and execute/search = 1. The order is owner, group, others. Thus <code>755</code> is <code>rwxr-xr-x</code>; <code>644</code> is <code>rw-r--r--</code>. Symbolic <code>u+x</code> adds execute permission for the owner (user class) without replacing other bits.</p>
            <ComparisonTable
              caption="Processes, resources and network access"
              headers={["Command", "Purpose / interpretation", "Example"]}
              rows={[
                ["ps aux", "Show processes for all users with BSD-style selection and user-oriented details on procps Linux.", "ps aux"],
                ["top · htop", "Live, refreshable process and resource view; htop is an optional interactive utility.", "top"],
                ["kill -9 PID", "Send signal 9 (SIGKILL); the target cannot catch it or clean up first.", "Use a valid process ID."],
                ["df -h [PATH]", "Show free/used space for filesystems in human-readable units.", "df -h /home"],
                ["du -sh PATH", "Summarize disk usage of a path; `-s` summarizes, `-h` uses readable units.", "du -sh project"],
                ["free -m", "Show memory and swap totals/usage in mebibyte-style units.", "free -m"],
                ["ssh USER@HOST", "Open an encrypted remote login or run a remote command.", "ssh learner@server.example"],
                ["scp SRC DEST", "Copy files over an SSH connection.", "scp report.pdf learner@host:/tmp/"],
                ["curl URL", "Transfer data using a URL; response data normally goes to standard output.", "curl https://example.org"],
                ["wget URL", "Retrieve content from a URL, normally saving it to a local file.", "wget https://example.org/file"],
                ["systemctl ACTION UNIT", "Query or manage systemd units; unavailable on systems not using systemd.", "systemctl status ssh.service"],
              ]}
            />
            <ComparisonTable
              caption="Standard streams and redirection"
              headers={["Syntax", "Effect", "Existing destination"]}
              rows={[
                ["COMMAND | COMMAND", "Connect left command's standard output to right command's standard input.", "No file is created by the pipe itself."],
                ["COMMAND > FILE", "Redirect standard output to a file.", "Creates or truncates the file."],
                ["COMMAND >> FILE", "Redirect standard output to a file in append mode.", "Keeps existing contents and adds output."],
                ["COMMAND < FILE", "Read standard input from a file.", "Does not change the input file."],
              ]}
            />
            <p className="text-sm text-muted">Linux command forms and option meanings checked against the <a className="text-accent underline" href="https://man7.org/linux/man-pages/man1/ls.1.html">ls(1)</a>, <a className="text-accent underline" href="https://man7.org/linux/man-pages/man1/chmod.1.html">chmod(1)</a>, <a className="text-accent underline" href="https://man7.org/linux/man-pages/man1/ps.1.html">ps(1)</a>, <a className="text-accent underline" href="https://man7.org/linux/man-pages/man1/kill.1.html">kill(1)</a>, <a className="text-accent underline" href="https://man7.org/linux/man-pages/man1/df.1.html">df(1)</a>, <a className="text-accent underline" href="https://man7.org/linux/man-pages/man1/du.1.html">du(1)</a>, <a className="text-accent underline" href="https://manpages.debian.org/bullseye/procps/free.1.en.html">free(1)</a>, <a className="text-accent underline" href="https://man7.org/linux/man-pages/man1/systemctl.1.html">systemctl(1)</a>, <a className="text-accent underline" href="https://man7.org/linux/man-pages/man1/ssh.1.html">ssh(1)</a>, <a className="text-accent underline" href="https://man7.org/linux/man-pages/man1/scp.1.html">scp(1)</a>, <a className="text-accent underline" href="https://curl.se/docs/manpage.html">curl</a> and <a className="text-accent underline" href="https://man7.org/linux/man-pages/man1/Wget.1.html">Wget(1)</a> manuals.</p>
            <ExamTip><code>df</code> reports filesystem capacity; <code>du</code> totals space used by a directory tree. <code>&gt;</code> replaces output, while <code>&gt;&gt;</code> appends it.</ExamTip>
          </>
        ),
        visualize: (
          <div className="space-y-4">
            <PermissionBitsVisualizer />
            <CommandTerminalSimulator />
            <LazyVisualizer
              title="Trace a pipe and redirection"
              steps={[
                { description: "grep selects lines that match the pattern.", content: <p>app.log → grep -i error → matching lines</p> },
                { description: "The pipe connects grep's standard output to sort's standard input.", content: <p>matching lines → | → sort</p> },
                { description: "The greater-than operator sends sorted output to a file.", content: <p>sort output → errors.txt (created or truncated)</p> },
                { description: "A later append redirection preserves existing archive contents.", content: <p>cat &lt; errors.txt → archive.txt with &gt;&gt; (append)</p> },
              ]}
            />
          </div>
        ),
        workedExamples: (
          <>
            <WorkedExample
              problem="A script currently has mode 644. Apply `chmod u+x script.sh`. Then determine what `chmod 755 script.sh` would set from scratch."
              steps={[
                "For 644: owner 6 = 4 + 2 = rw-, group 4 = r--, others 4 = r--.",
                "`u+x` adds the owner's execute bit, so 644 becomes 744 (rwxr--r--).",
                "For 755: owner 7 = 4 + 2 + 1 = rwx; group 5 = 4 + 1 = r-x; others 5 = 4 + 1 = r-x.",
              ]}
              answer="After `u+x`, the original 644 mode becomes 744. Explicit `chmod 755` sets rwxr-xr-x, replacing the prior permission bits."
            />
            <WorkedExample
              problem="Find case-insensitive ERROR lines in app.log, sort them, and write the result to errors.txt; then append that result to archive.txt using standard input redirection."
              steps={[
                "`grep -i error app.log` prints matching lines; `-i` ignores letter case.",
                "`| sort` passes those lines as sort's input and sorts them.",
                "`> errors.txt` creates or truncates errors.txt and stores sorted output.",
                "`cat < errors.txt >> archive.txt` reads from errors.txt and appends cat's output to archive.txt.",
              ]}
              answer="The first pipeline creates a sorted match file. The second command appends that file's contents to the archive without replacing earlier archive data."
            />
            <CodeBlock code={'grep -i error app.log | sort > errors.txt\ncat < errors.txt >> archive.txt'} language="bash" />
          </>
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question: "A user wants new command output added to an existing log without deleting its current contents. Which operator should redirect standard output?",
              options: ["<", ">", ">>", "|"],
              correctIndex: 2,
              hint: "Choose the output redirection that opens the destination in append mode.",
              explanation: "`>>` appends standard output. `>` creates or truncates the destination; `<` redirects input, and `|` connects two commands.",
            }}
          />
        ),
      }}
    />
  );
}
