# Bank Exam Preparation

A learning platform for Bangladesh Bank and Combined Bank exam candidates. IT lessons and practice content are authored in the repository; account and study progress features will be added in later tasks.

## Requirements

- Node.js 26.15.0 (see `.nvmrc`)
- npm (included with Node.js)

With [nvm](https://github.com/nvm-sh/nvm), install and select the project version with:

```bash
nvm install
nvm use
```

## Local setup

```bash
git clone git@github.com:AbdullahRFA/self-learning-platform.git
cd self-learning-platform
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser. The initial scaffold does not require environment variables. `.env.example` lists the public Supabase and site URL variables that later tasks will use; its values are intentionally empty.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js development server. |
| `npm run build` | Create a production build using Next.js Webpack. |
| `npm start` | Serve a previously built application. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Generate Next.js route types and run TypeScript checks. |
| `npm test` | Run Vitest; succeeds when no test files exist yet. |
| `npm run check:content` | Run the content-check stub; validation will be added with the syllabus registry. |
| `npm run verify` | Run lint, typecheck, test, content check, and production build in order. |
| `npm run format` | Format project files with Prettier. |
| `npm run format:check` | Check formatting with Prettier. |

## Project notes

- Read [AGENTS.md](AGENTS.md) before making changes. `CLAUDE.md` points to the same instructions.
- The ordered task checklist is in [docs/PROGRESS.md](docs/PROGRESS.md); project decisions are in [docs/DECISIONS.md](docs/DECISIONS.md).
- Keep local environment files private. Commit only `.env.example`, with empty values.
- This repository uses Vercel's Git integration for deployment. The production project will be configured in Task 02.
