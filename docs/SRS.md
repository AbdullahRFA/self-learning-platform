# Software Requirements Specification (SRS)
## Bank IT & General Exam Preparation Web Platform

**Standard:** IEEE 830-1998 Adapted for Modern Full-Stack Web Applications  
**Target Stack:** Next.js (App Router, React, TypeScript/JS, HTML/CSS), Supabase (Auth, PostgreSQL, Storage)  
**Content Scope:** 30 Core IT Chapters & 140+ Sub-Topics (from *COMPACT IT Written: Complete Master Syllabus*) + General Bank Preparation Module

---

## 1. Introduction

### 1.1 Purpose
This document specifies the functional, architectural, database, and non-functional requirements for an interactive online learning platform designed specifically for **Bangladesh Bank (AP, AME, Senior Officer–IT)** and **Combined Bank (Officer IT / Senior Officer IT / General)** exam candidates. The platform combines hardcoded, ultra-fast, interactive textbook-grade lessons (with diagrams and animations) with a Supabase-backed user tracking, examination, and analytics engine.

### 1.2 Scope & Core Philosophy
* **Hybrid Static-Dynamic Architecture:** All educational content (chapters, sub-topics, explanations, code snippets, diagrams, and interactive animations) is authored directly in the codebase (Next.js / React / TSX / HTML / CSS / JS) for near-instant load times, zero database read costs for content, and rich custom visualizations.
* **User-Centric Database:** Supabase PostgreSQL is reserved strictly for user profiles, chapter completion states, practice logs, MCQ/Written exam attempts, and performance analytics.
* **Exam-First Pedagogy:** Every topic supports a 4-stage mastery loop: **Read & Visualize $\rightarrow$ Practice $\rightarrow$ Test (MCQ & Written) $\rightarrow$ Review & Retake**.

### 1.3 Competitive Platform Analysis & Recommended Upgrades
To compete with leading EdTech platforms (such as Brilliant.org, GeeksforGeeks, Khan Academy, and LeetCode), the following strategic modifications are integrated into this SRS beyond the baseline requirements:

| Benchmark Platform | Best Practice Analyzed | Modification Integrated into This Platform |
| :--- | :--- | :--- |
| **Brilliant.org** | Interactive visual intuition over walls of text | Embed interactive React/SVG/Canvas animations (e.g., CPU Fetch-Decode-Execute, BST/AVL rotations, TCP 3-Way Handshake, Subnetting calculators) directly inside hardcoded sub-topic pages. |
| **GeeksforGeeks / LeetCode** | Instant practice & code tracing | Add an inline **Practice Sandbox** per sub-topic (Output tracing for C/C++/Java, SQL query dry-runs, K-Map/IP Subnetting step-checkers) before the formal exam. |
| **Khan Academy / Duolingo** | Spaced repetition & streaks | Track daily study streaks, mastery percentages per chapter, and a **"Weak Topics / Mistake Notebook"** auto-populated from wrong MCQ answers. |
| **BIBM / IBA Written Reality** | Bank IT exams require handwritten/structured 10-mark answers | Enhance the **Written Exam** module with a dual-mode submission: (1) Rich-text/Code/LaTeX editor, OR (2) **Upload Handwritten Answer Photo/PDF** to Supabase Storage, paired with a **Model Answer + Self-Grading Rubric** so students can score themselves accurately. |

---

## 2. Overall Description

### 2.1 User Classes
1. **Guest / Unauthenticated User:** Can view the landing page, syllabus preview, and login/signup screens.
2. **Authenticated Student (Primary User):** Has full access to the Dashboard, General Bank & IT Bank modules, interactive lessons, practice sections, unlimited MCQ/Written exam retakes, chapter completion tracking, and personal performance analytics.
3. **Content Developer / Admin (Codebase Level):** Updates chapters, sub-topics, diagrams, and exam question banks directly via Git/Next.js deployments.

### 2.2 System Architecture Overview
* **Frontend & Full-Stack Framework:** Next.js (App Router) with React, Tailwind CSS, and animation/diagram libraries (e.g., Framer Motion, Mermaid.js, React Flow, or custom SVG/Canvas components).
* **Authentication:** Supabase Auth using `@supabase/ssr` with `httpOnly` cookies for secure server-side and client-side session management.
* **Database:** Supabase PostgreSQL with Row Level Security (RLS) enabled on all tables so users can only read/write their own activity records.
* **File Storage:** Supabase Storage (private user buckets) for storing user profile avatars and optional uploaded handwritten written-exam answer sheets.

---

## 3. Functional Requirements

### 3.1 Authentication & Account Management (FR-AUTH)
* **FR-AUTH-01 (Manual Sign-Up & Login):** Users must be able to register and log in using an email address (e.g., Gmail) and password, with email verification and password reset flows.
* **FR-AUTH-02 (Google OAuth):** Users must be able to sign in with one click using **Login with Google** via Supabase OAuth.
* **FR-AUTH-03 (Session Security):** Sessions must be refreshed via Next.js server-side proxy/middleware and verified on protected routes and Server Actions using `getClaims()` / `getUser()` (never trusting unverified client sessions).
* **FR-AUTH-04 (Post-Login Redirect):** Upon successful authentication, users are automatically redirected to `/dashboard`.

### 3.2 Dashboard & Navigation Hierarchy (FR-DASH)
* **FR-DASH-01 (Main Preparation Card):** The Dashboard (`/dashboard`) displays a primary parent section/card titled **"Bank Exam Preparation"**.
* **FR-DASH-02 (Dual Track Cards):** Inside/under the "Bank Exam Preparation" card, two distinct interactive cards are rendered:
  1. **General Bank Preparation** (e.g., Bangla, English, Math, General Knowledge, Analytical Ability — structured for future/parallel expansion).
  2. **IT Bank Preparation** (Contains all 30 chapters and 140+ sub-topics from the Master Syllabus).
* **FR-DASH-03 (Dashboard Summary Widgets):** Display quick-glance metrics on the dashboard: Overall Syllabus Completion (`X / 30 Chapters`), Current Study Streak, Recent Activity Feed, and a **"Resume Where You Left Off"** button.

### 3.3 IT Bank Preparation: Curriculum & Content Delivery (FR-CONT)
* **FR-CONT-01 (Hardcoded Static Content):** All 30 chapters (from `01. Computer Fundamentals` to `30. Numerical Analysis`) and their sub-topics are built directly as Next.js pages/components (e.g., `/it-bank/[chapterSlug]/[subtopicSlug]`).
* **FR-CONT-02 (Standardized Sub-Topic Page Layout):** Every sub-topic page must include:
  1. **Clear Conceptual Explanation:** Written in simple, exam-focused language with key definitions, formulas (rendered via KaTeX/LaTeX), and comparison tables.
  2. **Visual Diagrams & Interactive Animations:** Custom React/SVG/Canvas visualizations (e.g., Cache Mapping, Pipeline Hazards, Linked List pointers, K-Map grouping, OSI Encapsulation, Banker's Algorithm step-through).
  3. **Worked Examples:** Real Bank IT exam-style solved problems (e.g., IPv4 Subnetting, SQL Query Analysis, C/C++/Java Output Tracing, CPU Scheduling Gantt Charts).
  4. **Inline Practice Section:** Interactive flashcards, fill-in-the-blank, or quick self-check questions with instant hints and explanations.
* **FR-CONT-03 (Chapter Completion Toggle):** At the end of each chapter (and on the chapter overview), users can click **"Mark Chapter as Completed"** (or unmark it). This state persists in Supabase and updates the progress bar immediately.
* **FR-CONT-04 (Global Search & Filtering):** Client-side instant search across all hardcoded chapters and sub-topics (e.g., searching "Normalization" or "Dijkstra" jumps directly to the sub-topic).

### 3.4 Examination System: MCQ & Written (FR-EXAM)
* **FR-EXAM-01 (Topic-Wise MCQ Exam):**
  * Each chapter/topic has a dedicated MCQ exam mode (timed or untimed).
  * Questions are loaded from static TypeScript/JSON files bundled with the topic.
  * Supports negative marking toggle (to simulate Bangladesh Bank / BIBM exam rules, e.g., `-0.25` per wrong answer).
  * Upon submission, displays instant score, accuracy percentage, time taken, and a detailed answer-by-answer review with explanations.
* **FR-EXAM-02 (Topic-Wise Written Exam):**
  * Simulates 5-mark and 10-mark analytical, mathematical, SQL, or coding written questions.
  * Users can answer via an **in-browser structured editor** (supporting text, code blocks, and math) OR **upload a photo/PDF of their handwritten answer** (stored in Supabase Storage).
  * After submission, the platform reveals the **Official Model Answer & Step-by-Step Marking Rubric**. Users can self-evaluate and record their score, which is saved to their exam history.
* **FR-EXAM-03 (Unlimited Retakes):** Users can retake both MCQ and Written exams for any topic an unlimited number of times. Every attempt is saved as a separate timestamped record in the database so users can track improvement over time (e.g., Attempt 1: 60% $\rightarrow$ Attempt 2: 90%).

### 3.5 Activity History & Performance Analytics (FR-ANALYT)
* **FR-ANALYT-01 (Activity Log):** A dedicated `/analytics` or `/history` page showing a chronological log of all practice sessions, completed chapters, MCQ attempts, and Written exam submissions.
* **FR-ANALYT-02 (Performance Charts):** Visual charts (using Recharts or Chart.js) displaying:
  * Score trends over time (retake improvement curve).
  * Chapter-wise mastery heatmap (Strong vs. Weak topics).
  * Accuracy rate & average time per MCQ.
* **FR-ANALYT-03 (Mistake Notebook):** Automatically aggregates incorrectly answered MCQ IDs from past attempts so the student can click **"Practice My Mistakes"** for targeted revision.

---

## 4. Database Design (Supabase PostgreSQL)

Because course content is hardcoded in Next.js, the database stays lean, fast, and strictly focused on user state. Chapters and sub-topics are referenced by stable string slugs (e.g., `01-computer-fundamentals`, `06-dbms-normalization`).

### 4.1 Core Tables Schema

```sql
-- 1. User Profiles (Synced with Supabase auth.users via Trigger)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  target_exam TEXT DEFAULT 'Bangladesh Bank IT',
  study_streak INT DEFAULT 0,
  last_active_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Chapter & Sub-topic Completion Progress
CREATE TABLE public.chapter_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  track_id TEXT NOT NULL, -- 'it-bank' or 'general-bank'
  chapter_slug TEXT NOT NULL, -- e.g., '05-data-structure-and-algorithm'
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  last_visited_subtopic TEXT, -- Enables "Resume Where You Left Off"
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, track_id, chapter_slug)
);

-- 3. Practice Session Logs
CREATE TABLE public.practice_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  chapter_slug TEXT NOT NULL,
  subtopic_slug TEXT NOT NULL,
  questions_attempted INT DEFAULT 0,
  questions_correct INT DEFAULT 0,
  duration_seconds INT DEFAULT 0,
  practiced_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. MCQ Exam Attempts (Supports Unlimited Retakes)
CREATE TABLE public.mcq_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  track_id TEXT NOT NULL,
  chapter_slug TEXT NOT NULL,
  attempt_number INT NOT NULL,
  total_questions INT NOT NULL,
  correct_count INT NOT NULL,
  wrong_count INT NOT NULL,
  skipped_count INT NOT NULL,
  score NUMERIC(5,2) NOT NULL, -- Supports negative marking decimals
  max_score NUMERIC(5,2) NOT NULL,
  time_taken_seconds INT NOT NULL,
  wrong_question_ids JSONB DEFAULT '[]'::jsonb, -- Powers Mistake Notebook
  answers_snapshot JSONB NOT NULL, -- Stores user selections for review
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Written Exam Attempts (Supports Text/Code + Handwritten File Upload)
CREATE TABLE public.written_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  track_id TEXT NOT NULL,
  chapter_slug TEXT NOT NULL,
  attempt_number INT NOT NULL,
  written_answers JSONB NOT NULL, -- [{ questionId, textAnswer, storageFilePath }]
  self_assessed_score NUMERIC(5,2),
  max_score NUMERIC(5,2) NOT NULL,
  time_taken_seconds INT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 4.2 Row Level Security (RLS) Policy Rule
Every table above must have RLS enabled with indexed `user_id` columns and policies enforcing `(select auth.uid()) = user_id` for `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.

---

## 5. Next.js Application Structure (Hardcoded Content Strategy)

To keep 30 chapters and 140+ sub-topics maintainable without a CMS or database, use a clean modular file structure:

```text
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx               # Manual Email/Password + Google OAuth
│   │   └── register/page.tsx
│   ├── auth/callback/route.ts           # Supabase OAuth PKCE callback
│   ├── dashboard/page.tsx               # "Bank Exam Preparation" -> General & IT Cards
│   ├── analytics/page.tsx               # Performance charts, streaks, mistake notebook
│   ├── general-bank/                    # General Bank Preparation Track
│   └── it-bank/
│       ├── page.tsx                     # All 30 Chapters Grid + Completion Progress
│       └── [chapterSlug]/
│           ├── page.tsx                 # Chapter Overview + Sub-topic List + Mark Complete
│           ├── [subtopicSlug]/page.tsx  # Hardcoded Lesson + Animations + Practice
│           ├── mcq-exam/page.tsx        # Timed MCQ Exam Engine + Retake History
│           └── written-exam/page.tsx    # Written Exam Editor/Upload + Model Answers
├── content/
│   └── it-bank/
│       ├── syllabus-registry.ts         # Metadata map of all 30 chapters & 140+ sub-topics
│       ├── 01-computer-fundamentals/
│       │   ├── 1-1-generations.tsx      # Hardcoded JSX/HTML content + examples
│       │   ├── 1-3-memory-cache.tsx     # Includes interactive Cache Mapping animation
│       │   ├── mcq-bank.ts              # Static MCQ array for Chapter 01
│       │   └── written-bank.ts          # Static Written questions & model answers
│       └── ... (up to 30-numerical-analysis/)
├── components/
│   ├── animations/                      # Reusable interactive visualizers (CPU, BST, TCP, etc.)
│   ├── exam/                            # MCQTimer, WrittenUploader, RubricScorer
│   └── ui/                              # Cards, ProgressBars, CodeBlocks, LaTeXRenderer
└── lib/
    └── supabase/
        ├── client.ts                    # Browser client
        ├── server.ts                    # Server Component / Server Action client
        └── dal.ts                       # Data Access Layer (verifies getClaims()/getUser())
```

---

## 6. Non-Functional Requirements (NFR)

1. **Performance:** Static chapter/sub-topic pages should achieve a Lighthouse Performance score of **90+** and load in under **1.5 seconds** on 4G mobile networks (critical for students in Bangladesh).
2. **Responsiveness & Readability:** Mobile-first responsive design with **Dark Mode / Light Mode** toggle (essential for long late-night study sessions), clean typography, and horizontal scroll wrappers for wide tables and code blocks.
3. **Security:**
   * All Supabase Auth tokens stored in `httpOnly`, `Secure`, `SameSite` cookies—never in `localStorage`.
   * Every Server Action and Route Handler validates the user session independently via the Data Access Layer.
   * Supabase Storage buckets for written exam uploads restricted to authenticated owners with file-size limits (e.g., max 5MB per PDF/image) and strict MIME-type validation.
4. **Scalability & Maintainability:** Because content is statically compiled in Next.js, the platform can serve thousands of concurrent readers with minimal Supabase database load, only hitting PostgreSQL on login, progress toggles, and exam submissions.

---

## 7. Recommended Phased Development Roadmap

1. **Phase 1 (Foundation & Auth):** Set up Next.js App Router, Tailwind CSS, Supabase project, Auth (Email/Password + Google OAuth), RLS database schema, and the Dashboard with the "Bank Exam Preparation" $\rightarrow$ "General Bank" & "IT Bank" cards.
2. **Phase 2 (Content Engine & First 5 High-Yield Chapters):** Build the `syllabus-registry.ts`, reusable Lesson/Diagram/Animation/Practice templates, and implement the highest-weightage Bank IT chapters first (`03. C Programming`, `05. DSA`, `06. DBMS`, `07. Networking`, `09. OS`).
3. **Phase 3 (Exam & Analytics Engine):** Implement the MCQ Exam runner (with negative marking & retakes), Written Exam module (with Supabase Storage upload + self-grading rubric), Chapter Completion toggles, and the `/analytics` dashboard.
4. **Phase 4 (Full Syllabus & Polish):** Populate the remaining 25 IT chapters and General Bank modules, add the Mistake Notebook, and optimize SEO/performance.