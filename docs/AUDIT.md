# Quality audit — Task 57

**Audit date:** 17 December 2026
**Scope:** content coverage, performance, accessibility, SEO, and application security.
**Branch:** `feature/57-seo-performance-security`

## Content coverage

`npm run check:content` passed: 30 chapters and all 169 registered sub-topics have lesson entries; chapter banks passed the content validator. The validator also checks the lesson registry references, MCQ and written-question schemas, question IDs, and minimum bank coverage.

## Performance

| Route | Lighthouse mobile performance | LCP (4G) | Result |
| --- | ---: | ---: | --- |
| `/` | Not measured | Not measured | No Lighthouse/browser executable in the environment; production host could not resolve from this shell. |
| Five heavy lesson routes | Not measured | Not measured | Same environment limitation; no score is inferred. |

The required production measurements could not be collected. `lighthouse`, Chrome/Chromium, Playwright, and Puppeteer are not installed. DNS lookups for the production Vercel host fail in this environment. The target (Performance 90+, LCP below 1.5 s on 4G) therefore remains unverified. Analytics charts and the AI grid-search and perceptron playgrounds are dynamically loaded; the latter two have accessible loading states. Production route-level bundle sizes and 4G timings remain to be measured in a browser-capable environment.

## Accessibility review

- Source review found a skip link, global visible `:focus-visible` outline, labelled form controls, named navigation landmarks, and reduced-motion handling in the visualizer.
- Visualizer sections now reference their visible heading through a unique React-generated ID.
- Theme color contrast was calculated from the CSS tokens: muted text on the light background is **4.79:1**, accent on light background **4.75:1**, muted text on dark background **8.34:1**, and accent on dark background **7.81:1**. These text pairs meet WCAG AA's 4.5:1 threshold.
- No browser-based keyboard, screen-reader, 360 px viewport, or visual contrast inspection was possible. Custom SVG diagrams vary by lesson; the source pass found labelled examples, but a complete rendered-lesson accessibility pass remains open.

## SEO

- Root metadata now provides a title template, description, application name, and Open Graph defaults; the landing and syllabus pages retain specific titles/descriptions.
- `/sitemap.xml` lists only the public landing page and public syllabus preview. Signed-in lesson routes are excluded.
- `/robots.txt` permits those public pages and disallows authentication, API, and signed-in route families.
- Metadata behavior and generated crawler files are type-checked and included in the production build; live crawler fetches could not be tested due DNS restrictions.

## Security review

- Source inventory covered all exported Server Actions under `src/features/**` and all App Router route handlers. Data-changing actions authenticate through `requireAuthenticatedUser()` and parse inputs with Zod; progress and practice actions also parse and check registry slugs. Auth form actions validate form data with Zod. OAuth callback/confirmation handlers constrain the destination and validate the required code/token and confirmation type. The written-file route calls an action that independently authenticates. The signed URL lookup now validates the path shape and binds it to the authenticated user's UUID before creating a URL.
- `supabase/tests/rls.sql` was reviewed, but could not be executed: no database URL or Supabase database credentials are present in the environment, and the Supabase CLI is unavailable. The last recorded hosted run is documented in `docs/PROGRESS.md`; current RLS status is not re-certified by this task.
- Response headers added: Content Security Policy, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and HSTS. The CSP allows same-origin app code, inline scripts needed by the current Next.js rendering setup, inline styles used by KaTeX, and Supabase HTTPS/WSS connections. Direct signed uploads use Supabase Storage and are covered by the `connect-src` rule. This CSP has **not** been exercised in a browser, so report violations and any upload/KaTeX regressions before tightening it.
- Auth-specific application rate limiting is not implemented in this repository. Configure and verify Supabase/provider rate limits or an edge rate limit before broad public launch; no auth abuse test was possible here.
- `npm audit` could not reach `registry.npmjs.org` because DNS/network access is unavailable. Dependency vulnerability status is unknown; rerun `npm audit` in a connected environment before launch.

## Verification and outstanding measurements

`npm run verify` passed: lint, typecheck, 217 tests across 55 files, content check (30 chapters / 169 sub-topics), and optimized production build. The first test run caught seven snapshots that expected the previous visualizer `aria-label`; the existing attribute was preserved alongside the heading reference, and the full suite passed on rerun. Build emitted existing KaTeX strict-mode warnings for line breaks in display math; build completed successfully. The build route table included `/robots.txt` and `/sitemap.xml`.

No high-severity vulnerability was identified by the source review, but npm advisory results and hosted RLS behavior could not be independently checked. Complete the Lighthouse, browser accessibility/CSP, npm audit, and RLS runs before marking the audit fully measured.
