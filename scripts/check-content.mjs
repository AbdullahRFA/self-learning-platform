import { readFileSync } from "node:fs";

const registryPath = new URL(
  "../src/content/it-bank/syllabus-registry.ts",
  import.meta.url,
);
const loadersPath = new URL(
  "../src/content/it-bank/chapter-loaders.ts",
  import.meta.url,
);
const registrySource = readFileSync(registryPath, "utf8");
const loadersSource = readFileSync(loadersPath, "utf8");
const registrySlugs = Array.from(
  registrySource.matchAll(/slug:\s*["']([^"']+)["']/g),
  (match) => match[1],
);
const chapterSlugs = registrySlugs.filter((slug) => /^\d{2}-[a-z]/.test(slug));
const subtopicSlugs = registrySlugs.filter((slug) => /^\d+-\d+-/.test(slug));
const duplicateSlugs = registrySlugs.filter(
  (slug, index) => registrySlugs.indexOf(slug) !== index,
);
const reservedSlugs = new Set(["mcq-exam", "written-exam"]);
const loaderBody =
  loadersSource.match(/chapterLoaders\s*=\s*\{([\s\S]*?)\}/)?.[1] ?? "";
const loaderKeys = Array.from(
  loaderBody.matchAll(/(?:^|\n)\s*["']?([\w-]+)["']?\s*:/g),
  (match) => match[1],
);
const errors = [];

if (chapterSlugs.length !== 30) {
  errors.push(`Expected 30 chapters; found ${chapterSlugs.length}.`);
}
if (subtopicSlugs.length !== 169) {
  errors.push(`Expected 169 sub-topics; found ${subtopicSlugs.length}.`);
}
if (duplicateSlugs.length > 0) {
  errors.push(`Duplicate slugs: ${[...new Set(duplicateSlugs)].join(", ")}.`);
}
const reservedFound = registrySlugs.filter((slug) => reservedSlugs.has(slug));
if (reservedFound.length > 0) {
  errors.push(`Reserved slugs used: ${reservedFound.join(", ")}.`);
}
const invalidLoaderKeys = loaderKeys.filter(
  (key) => !chapterSlugs.includes(key),
);
if (invalidLoaderKeys.length > 0) {
  errors.push(
    `Loader keys missing from registry: ${invalidLoaderKeys.join(", ")}.`,
  );
}

if (errors.length > 0) {
  console.error(
    errors.map((error) => `Content check failed: ${error}`).join("\n"),
  );
  process.exitCode = 1;
} else {
  console.log(
    `Content check passed: ${chapterSlugs.length} chapters, ${subtopicSlugs.length} sub-topics.`,
  );
}
