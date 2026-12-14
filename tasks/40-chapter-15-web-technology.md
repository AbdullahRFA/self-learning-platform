# Task 40 — Chapter 15: Web Technology

**Branch:** `feature/40-chapter-15-web-technology`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `39-chapter-14-discrete-mathematics` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/15-web-technology/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** HTML/CSS box model playground; request-response and AJAX sequence; DOM event flow
**Worked example types:** HTML, CSS and JavaScript output questions; JSON parsing; PHP and ASP.NET snippets
**Accuracy rules:** Never execute learner input as code. Label jQuery and classic ASP.NET material as legacy where appropriate.

**Question banks**
- MCQs: at least 40, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (15.1 to 15.8)

### 15.1 Website
File: `15-1-website.tsx`
* **Web Architecture:** Static vs. Dynamic websites; Client-Server model; URL anatomy (Protocol, Subdomain, Domain, Port, Path, Query String, Fragment); HTTP Request/Response structure, HTTP Methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), and HTTP Status Codes (`200`, `201`, `301`, `400`, `401`, `403`, `404`, `500`, `502`, `503`).
* **State Management:** Cookies vs. Sessions vs. LocalStorage vs. SessionStorage.

### 15.2 HTML
File: `15-2-html.tsx`
* **HTML5 Essentials:** DOCTYPE, Semantic HTML5 tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`), Forms & Input types (`GET` vs. `POST` form submission), Tables (`rowspan`, `colspan`), Lists, and Meta tags.

### 15.3 CSS
File: `15-3-css.tsx`
* **CSS Styling & Layout:** Inline, Internal, and External CSS; Selectors & Specificity hierarchy (`!important` > Inline > ID > Class > Element); The CSS Box Model (`Content`, `Padding`, `Border`, `Margin`); Flexbox & CSS Grid basics; Responsive Web Design (Media Queries).

### 15.4 JavaScript
File: `15-4-javascript.tsx`
* **Core JavaScript & ES6+:** `var` vs. `let` vs. `const` (Hoisting & Block scope); Data types & Type coercion (`==` vs. `===`); DOM Manipulation (`getElementById`, `querySelector`, Event Listeners); Closures, Callbacks, Promises, and `async/await`.

### 15.5 jQuery
File: `15-5-jquery.tsx`
* **jQuery Basics:** `$` selector syntax, DOM traversal, Event handling, and `$.ajax()` shorthand methods.

### 15.6 Ajax & JSON
File: `15-6-ajax-and-json.tsx`
* **Asynchronous Web & Data Formats:** AJAX (`XMLHttpRequest` / `fetch` API) workflow without page reload; JSON syntax, data types, `JSON.parse()`, `JSON.stringify()`, and JSON vs. XML comparison; RESTful API principles.

### 15.7 ASP.NET
File: `15-7-asp-net.tsx`
* **ASP.NET Framework:** Web Forms vs. ASP.NET MVC vs. ASP.NET Core; CLR (Common Language Runtime), Page Lifecycle, `ViewState`, `Web.config`, and Razor syntax.

### 15.8 PHP
File: `15-8-php.tsx`
* **Server-Side PHP:** Superglobals (`$_GET`, `$_POST`, `$_SESSION`, `$_COOKIE`, `$_SERVER`), `include` vs. `require`, Database connectivity (`PDO` vs. `MySQLi`), and `echo` vs. `print`.

## Commit plan (minimum)
1. `feat(ch15): add 15.1 website lesson`
2. `feat(ch15): add 15.2 html lesson`
3. `feat(ch15): add 15.3 css lesson`
4. `feat(ch15): add 15.4 javascript lesson`
5. `feat(ch15): add 15.5 jquery lesson`
6. `feat(ch15): add 15.6 ajax & json lesson`
7. `feat(ch15): add 15.7 asp.net lesson`
8. `feat(ch15): add 15.8 php lesson`
9. `feat(ch15): add MCQ bank`
10. `feat(ch15): add written questions and rubrics`
11. `test(ch15): verify visualizer logic and register lessons`

## Done when
- [ ] All 8 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `41-chapter-16-internet-of-things`
