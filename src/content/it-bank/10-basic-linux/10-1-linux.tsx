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
import { DirectoryTreeExplorer } from "./linux-visualizers";

export default function LinuxLesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Linux">
              An open-source, Unix-like operating system family built around the Linux kernel. The kernel manages hardware and core resources; a shell interprets user commands and starts programs.
            </Definition>
            <p><strong>Kernel and shell.</strong> The kernel schedules processes, manages memory, enforces access controls and connects software to devices. Bash (Bourne Again SHell) and Zsh (Z shell) are command interpreters. A shell accepts a command, expands its syntax and asks the operating system to run a program; it is not the kernel.</p>
            <ComparisonTable
              caption="Linux system components"
              headers={["Component", "Role", "Example / distinction"]}
              rows={[
                ["Hardware", "Physical CPU, memory and devices", "CPU, disk, network adapter"],
                ["Kernel", "Controls resources and mediates hardware access", "Linux kernel"],
                ["Shell", "Reads commands and launches programs", "Bash and Zsh are shells"],
                ["User program", "Performs an end-user task", "Editor, browser, grep"],
              ]}
            />
            <p><strong>Filesystem Hierarchy Standard (FHS).</strong> FHS describes conventional directory purposes under one root directory, written <code>/</code>. It is a standard for layout; distributions may use merged directories or additional paths.</p>
            <ComparisonTable
              caption="Important FHS paths"
              headers={["Path", "Typical purpose"]}
              rows={[
                ["/bin", "Essential user commands; often a link into /usr/bin on current systems."],
                ["/etc", "Host-specific system configuration."],
                ["/var", "Variable data such as logs, queues and caches."],
                ["/home", "Personal home directories for standard users."],
                ["/root", "The root administrator's home directory; distinct from /."],
                ["/dev", "Device files that represent devices or kernel interfaces."],
                ["/proc", "Virtual filesystem exposing process and kernel information."],
                ["/tmp", "Temporary files; retention and cleanup depend on system policy."],
              ]}
            />
            <p><strong>Root and standard users.</strong> Root (user ID 0) can administer the system and bypass many discretionary file-permission checks. A standard user has limited access and normally uses a controlled privilege tool such as <code>sudo</code> for an authorized administrative command. Root access is powerful, not a separate filesystem location.</p>
            <ExamTip>Do not confuse <code>/</code> (the filesystem root) with <code>/root</code> (root user&apos;s home directory), or a shell with the kernel.</ExamTip>
          </>
        ),
        visualize: (
          <div className="space-y-4">
            <LazyVisualizer
              title="From a shell command to a device"
              steps={[
                { description: "A user types a command into Bash or Zsh.", content: <p>Prompt → shell parses command and arguments</p> },
                { description: "The shell starts a program with the user's identity.", content: <p>Shell → process (for example, ls)</p> },
                { description: "The program requests protected services from the kernel.", content: <p>Process → system call → Linux kernel</p> },
                { description: "The kernel mediates access to memory, files and devices.", content: <p>Kernel ↔ CPU · memory · storage · devices</p> },
              ]}
            />
            <DirectoryTreeExplorer />
          </div>
        ),
        workedExamples: (
          <>
            <WorkedExample
              problem="A standard user types `cat /var/log/app.log`. Which parts handle the command, and which path identifies the log?"
              steps={[
                "Bash or Zsh parses the command line and starts the cat program under the user's identity.",
                "The kernel checks access and performs file operations requested by cat.",
                "The absolute path starts at /; /var is variable data and /var/log/app.log names the log file.",
              ]}
              answer="The shell interprets and launches; the kernel mediates file access; the file is under /var/log. A standard user reads it only if permissions allow."
            />
            <CodeBlock code={'$ pwd\n/home/samira\n$ ls /etc\n...'} language="bash" />
          </>
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question: "Which statement correctly distinguishes `/root` from `/`?",
              options: ["/root is root user's home; / is the top of the filesystem hierarchy.", "/root is the Linux kernel; / is the Bash home.", "/root stores all user homes; / is only temporary files.", "/root and / are interchangeable names for the same directory."],
              correctIndex: 0,
              hint: "One is a user's home directory; the other is the filesystem's starting point.",
              explanation: "/ is the filesystem root. /root is conventionally the home directory of the root administrator.",
            }}
          />
        ),
      }}
    />
  );
}
