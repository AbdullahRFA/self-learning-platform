export interface GeneralBankSubject {
  slug: string;
  title: string;
  status: "coming-soon";
}

/** Subject metadata is the source of truth for General Bank navigation and pages. */
export const generalBankSubjects = [
  { slug: "bangla", title: "Bangla", status: "coming-soon" },
  { slug: "english", title: "English", status: "coming-soon" },
  { slug: "math", title: "Math", status: "coming-soon" },
  {
    slug: "general-knowledge",
    title: "General Knowledge",
    status: "coming-soon",
  },
  {
    slug: "analytical-ability",
    title: "Analytical Ability",
    status: "coming-soon",
  },
] as const satisfies readonly GeneralBankSubject[];

export type GeneralBankSubjectSlug =
  (typeof generalBankSubjects)[number]["slug"];

export function getGeneralBankSubject(slug: string) {
  return generalBankSubjects.find((subject) => subject.slug === slug);
}
