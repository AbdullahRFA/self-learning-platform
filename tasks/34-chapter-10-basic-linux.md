# Task 34 — Chapter 10: Basic Linux

**Branch:** `feature/34-chapter-10-basic-linux`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `33-chapter-08-telecommunication` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/10-basic-linux/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** directory tree explorer; permission bits to octal converter; simulated command terminal (no real execution)
**Worked example types:** command usage and output; chmod calculations; piping and redirection
**Accuracy rules:** Verify command options against the manual pages.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (10.1 to 10.3)

### 10.1 Linux
File: `10-1-linux.tsx`
* **Linux Architecture & FHS:** Kernel, Shell (Bash, Zsh), Filesystem Hierarchy Standard (`/bin`, `/etc`, `/var`, `/home`, `/root`, `/dev`, `/proc`, `/tmp`), and Root vs. Standard user privileges.

### 10.2 Some important Linux Commands
File: `10-2-some-important-linux-commands.tsx`
* **File, Directory & Permission Commands:** `ls -la`, `cd`, `pwd`, `mkdir`, `rm -rf`, `cp`, `mv`, `cat`, `grep`, `find`, `chmod` (numeric `755`, `644` & symbolic `u+x`), `chown`.
* **Process, Disk & Network Commands:** `ps aux`, `top` / `htop`, `kill -9`, `df -h`, `du -sh`, `free -m`, `ssh`, `scp`, `curl`, `wget`, `systemctl`, and Piping/Redirection (`|`, `>`, `>>`, `<`).

### 10.3 Key Board Shortcuts
File: `10-3-key-board-shortcuts.tsx`
* **Linux Bash Terminal Shortcuts:** `Ctrl + C` (SIGINT), `Ctrl + Z` (SIGTSTP), `Ctrl + D` (EOF/Exit), `Ctrl + L` (Clear), `Ctrl + R` (Reverse command search), `Ctrl + A` / `Ctrl + E`.

## Commit plan (minimum)
1. `feat(ch10): add 10.1 linux lesson`
2. `feat(ch10): add 10.2 some important linux commands lesson`
3. `feat(ch10): add 10.3 key board shortcuts lesson`
4. `feat(ch10): add MCQ bank`
5. `feat(ch10): add written questions and rubrics`
6. `test(ch10): verify visualizer logic and register lessons`

## Done when
- [ ] All 3 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `35-chapter-11-digital-logic-design-part-1`
