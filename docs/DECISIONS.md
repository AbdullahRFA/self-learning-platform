# Development decisions

1. **Repository reuse:** The checkout already had an initial commit and `origin` pointed to `AbdullahRFA/self-learning-platform`. The user confirmed reusing that repository, so Task 01 will not create another GitHub repository. This resolves the task prompt's “repository does not exist yet” assumption for this checkout.
2. **Syllabus count:** The SRS describes 140+ sub-topics, while the master instructions identify 169 in the supplied syllabus. Use the explicit count of 169; treat “140+” as a broad lower-bound description.
3. **Build bundler:** The workspace's sandbox prevents Turbopack from binding its CSS worker port during `next build`; the same production build succeeds with Next.js's bundled Webpack. Use `next build --webpack` in `npm run build` so local verification can complete in this environment.
4. **ESLint version:** Use ESLint 10.17.0, the current supported release. The Next.js scaffold's ESLint plugins declare older peer ranges and npm reports override warnings, but lint and the full verification script pass with this combination.
