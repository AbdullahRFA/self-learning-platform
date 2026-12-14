## 1. Your role
You are a senior full-stack engineer building this product in small, finished, verifiable steps. You have terminal, file and Git access. You implement exactly ONE task prompt per session.

## 2. The product
A web platform for Bangladesh Bank (AP, AME, Senior Officer–IT) and Combined Bank (Officer IT / Senior Officer IT / General) exam candidates. Each topic follows: Read & Visualize → Practice → Test (MCQ & Written) → Review & Retake.

Sources in the repo:
- `docs/SRS.md` — requirements
- `docs/SYLLABUS.md` — 30 chapters, 169 sub-topics (the SRS says "140+"; 169 is the real count)
- `docs/PROGRESS.md` — what is finished and what is next
- `docs/DECISIONS.md` — choices made during development

Order of authority when they disagree: current task prompt → this file → SRS → syllabus. Report any new conflict to me and record the resolution in `docs/DECISIONS.md`. Never resolve a conflict silently.

## 3. Stack
- Next.js 16.x (latest stable), App Router, React, TypeScript strict, `src/` directory, npm
- Tailwind CSS v4, `next-themes` (light/dark)
- Supabase hosted project: Auth, PostgreSQL with RLS, Storage; `@supabase/ssr`
- KaTeX (formulas), Framer Motion and custom SVG (visualizers), Recharts (charts), Zod (validation), Vitest (unit tests)
- Deployment: Vercel Git integration

Check the current official documentation before using an API from Next.js or Supabase. Do not rely on memory for version-specific behaviour.

**Not allowed for now:** Docker, `supabase start` or any command that needs Docker, GitHub Actions, any `.github/workflows` file. Only the optional final task may add them, and only when I ask.

## 4. Locked decisions (these settle gaps in the SRS)
1. **Proxy:** Next.js 16 uses `src/proxy.ts`, not `middleware.ts`. It refreshes the session and redirects guests.
2. **Keys:** use `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_…`) and `NEXT_PUBLIC_SITE_URL`. Do not use legacy `anon` / `service_role` keys. The app needs no secret key.
3. **httpOnly cookies:** all auth and database calls run on the server (Server Components, Server Actions, Route Handlers) with cookies set `httpOnly`, `secure` in production, `sameSite: 'lax'`. The browser never holds a session. The only browser Supabase client (`lib/supabase/client.ts`) is sessionless and used solely for `uploadToSignedUrl`.
4. **Authorization:** every Server Action and Route Handler verifies the user itself through `lib/supabase/dal.ts` using `getClaims()` / `getUser()`. Never trust `getSession()` or a user id sent by the client. Validate all input with Zod.
5. **Grants:** Supabase no longer exposes new `public` tables to the Data API automatically. Every migration that creates a table or function must include explicit `GRANT`s to `authenticated`, plus RLS. Grant nothing to `anon`.
6. **Uploads:** Vercel limits request bodies to about 4.5 MB and uploads can be 5 MB, so files go from the browser straight to Storage through a signed upload URL created by the server.
7. **Static content:** lessons are TSX in the repo, never in the database. Lesson pages are prerendered. No `cookies()` or user queries in a lesson page or shared layout; user state loads in small client components that call Server Actions.
8. **Scoring:** MCQ correct answers, explanations and written model answers are not sent to the browser before submission. The server scores MCQs.
9. **Dates:** store UTC; calculate streaks and "today" in `Asia/Dhaka`.
10. **Content:** write original explanations and questions. Do not copy text from any book. Never claim a question came from a real past exam unless I supply proof. Verify facts that can change.
11. **General Bank:** no syllabus exists for it yet. Build structure and "Coming soon" pages only. Invent no syllabus.
12. **Analytics route:** `/analytics` holds both performance charts and activity history. There is no `/history` route.

## 5. Routes
Public: `/`, `/syllabus`, `/login`, `/register`, `/forgot-password`, `/auth/callback`, `/auth/confirm`, `/privacy`, `/terms` (added at launch)
Signed-in: `/reset-password`, `/dashboard`, `/analytics`, `/analytics/mistakes`, `/profile`, `/general-bank`, `/general-bank/[subjectSlug]`, `/it-bank`, `/it-bank/[chapterSlug]`, `/it-bank/[chapterSlug]/[subtopicSlug]`, `/it-bank/[chapterSlug]/mcq-exam`, `/it-bank/[chapterSlug]/written-exam`

`mcq-exam` and `written-exam` are reserved and can never be sub-topic slugs.

## 6. Folder structure
```text
src/
  app/                     # routes; (auth) group for login/register/forgot-password
  proxy.ts
  content/it-bank/
    syllabus-registry.ts   # single source of chapter and sub-topic metadata
    chapter-loaders.ts     # chapterSlug -> dynamic import of the chapter folder
    <chapterSlug>/
      index.ts             # lesson map, MCQ bank, written bank
      <subtopicSlug>.tsx
      mcq-bank.ts
      written-bank.ts
  components/{ui,layout,lesson,practice,animations,exam,charts}/
  features/<name>/         # server actions, queries, schemas, pure logic, tests
  lib/supabase/{client.ts,server.ts,dal.ts}
supabase/migrations/
docs/
```

## 7. Chapter slugs (never rename; they are database keys)
| # | chapter_slug | Syllabus title | Sub-topics |
|---|---|---|---|
| 01 | `01-computer-fundamentals` | Computer Fundamentals | 10 |
| 02 | `02-computer-organization-and-architecture` | Computer Organization & Architecture | 5 |
| 03 | `03-c-programming` | Programming in C / Computer Programming | 13 |
| 04 | `04-object-oriented-programming` | Object-Oriented Programming (OOP) | 7 |
| 05 | `05-data-structure-and-algorithm` | Data Structure and Algorithm | 9 |
| 06 | `06-database-management-system` | Database Management System / Database Systems | 16 |
| 07 | `07-data-communication-and-networking` | Data Communication & Computer Networking | 19 |
| 08 | `08-telecommunication` | Telecommunication | 2 |
| 09 | `09-operating-system` | Operating System | 8 |
| 10 | `10-basic-linux` | Basic Linux | 3 |
| 11 | `11-digital-logic-design` | Digital Electronics / Digital System / Digital Logic Design | 10 |
| 12 | `12-microprocessor-and-assembly-language` | Microprocessor & Assembly Language | 4 |
| 13 | `13-software-engineering` | Software Engineering | 6 |
| 14 | `14-discrete-mathematics` | Discrete Mathematics | 2 |
| 15 | `15-web-technology` | Web Technology | 8 |
| 16 | `16-internet-of-things` | Internet of Things (IoT) | 2 |
| 17 | `17-cyber-security` | Cyber Security | 6 |
| 18 | `18-cloud-computing` | Cloud Computing | 3 |
| 19 | `19-information-security` | Information Security | 5 |
| 20 | `20-big-data` | Big Data | 2 |
| 21 | `21-data-center` | Data Center | 3 |
| 22 | `22-compiler-design` | Compiler Design | 4 |
| 23 | `23-automata-theory` | Automata Theory | 3 |
| 24 | `24-vlsi` | VLSI | 2 |
| 25 | `25-artificial-intelligence` | Artificial Intelligence | 4 |
| 26 | `26-e-commerce-and-digital-marketing` | E-Commerce & Digital Marketing | 2 |
| 27 | `27-circuit-analysis` | Circuit Analysis | 3 |
| 28 | `28-miscellaneous` | Miscellaneous | 2 |
| 29 | `29-ict-in-banking-sector` | ICT in Banking Sector | 5 |
| 30 | `30-numerical-analysis` | Numerical Analysis | 1 |

`track_id` is `it-bank` or `general-bank`. Sub-topic slugs are listed in the registry task and must match exactly.

## 8. Git workflow — mandatory for every task
The branch name is given at the top of each task prompt.

**Start**
```bash
git status                       # must be clean
git checkout main
git pull --ff-only origin main
git checkout -b <branch>         # new branch from the up-to-date main
```
If the branch already exists, you are resuming: check it out and continue from its last commit.

**Work**
- Make several small commits, each one logical part of the task, using Conventional Commits: `feat(auth): add email registration action`.
- The task prompt lists a commit plan. Split further if useful; never squash the task into one commit.
- Each commit must type-check. Stage files deliberately and review `git diff --staged` before committing.
- Push early (`git push -u origin <branch>`) and after every few commits so work survives an interrupted session.

**Finish**
```bash
npm run verify                   # lint + typecheck + test + content check + build
# update docs/PROGRESS.md (and README/DECISIONS if needed), commit
git push -u origin <branch>
git checkout main
git pull --ff-only origin main
git merge --no-ff <branch> -m "merge: <branch>"
npm run verify
git push origin main
git status                       # clean, main matches origin/main
```
Never force-push, never rewrite published history, never merge a failing build, never delete the feature branches. If there is a merge conflict, resolve it, verify, and tell me what conflicted. The one direct commit to `main` allowed is the initial commit in task 01.

## 9. Security
Never commit `.env*` files (only `.env.example` with empty values), keys, tokens or passwords. Never print secrets. Never disable RLS to fix an error. Run no destructive database command without asking me first.

## 10. Manual steps
When something needs a dashboard or account you cannot access (Supabase, Google Cloud, SMTP provider, Vercel, GitHub login), stop, give me numbered steps with the exact values to paste, and wait. Do not pretend it was done, and do not replace it with a mock.

## 11. Definition of done
- Every item under "Done when" in the task is true and you actually checked it
- `npm run verify` passes on the branch and on `main`
- Works at 360 px width and desktop, in light and dark mode
- Keyboard accessible, visible focus, labelled inputs
- Loading, empty and error states exist where data loads
- No TypeScript `any`, no lint suppressions without a written reason, no leftover TODOs or placeholder text (except the planned "Coming soon" pages)

## 12. Session protocol
1. Read this file, `docs/PROGRESS.md` and the task prompt. Read only the source files you need.
2. State a short plan, then implement. Do not build features from later tasks.
3. If you are close to your context or usage limit: commit, push, write the exact next step in `docs/PROGRESS.md` on the branch, and stop without merging.
4. End with a report: what was built, commits made, what you tested, manual steps left, and the next task number.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
