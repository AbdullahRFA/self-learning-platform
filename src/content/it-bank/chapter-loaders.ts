import "server-only";

import type { ComponentType } from "react";

import type { ChapterSlug } from "./syllabus-registry";

export interface ChapterContent {
  lessons: Readonly<Record<string, ComponentType>>;
  written?: readonly {
    id: string;
    subtopicSlug: string;
    marks: number;
    question: string;
    modelAnswer: string;
    rubric: readonly { criterion: string; points: number }[];
  }[];
  mcqs?: readonly {
    id: string;
    subtopicSlug: string;
    question: string;
    options: readonly string[];
    correctIndex: number;
    explanation: string;
    difficulty: string;
  }[];
}

export type ChapterLoader = () => Promise<ChapterContent>;

export const chapterLoaders: Partial<Record<ChapterSlug, ChapterLoader>> = {
  "01-computer-fundamentals": () => import("./01-computer-fundamentals"),
  "02-computer-organization-and-architecture": () =>
    import("./02-computer-organization-and-architecture"),
  "03-c-programming": () => import("./03-c-programming"),
  "04-object-oriented-programming": () =>
    import("./04-object-oriented-programming"),
  "05-data-structure-and-algorithm": () =>
    import("./05-data-structure-and-algorithm"),
  "06-database-management-system": () =>
    import("./06-database-management-system"),
  "07-data-communication-and-networking": () =>
    import("./07-data-communication-and-networking"),
  "08-telecommunication": () => import("./08-telecommunication"),
  "09-operating-system": () => import("./09-operating-system"),
  "10-basic-linux": () => import("./10-basic-linux"),
  "11-digital-logic-design": () => import("./11-digital-logic-design"),
  "12-microprocessor-and-assembly-language": () =>
    import("./12-microprocessor-and-assembly-language"),
  "14-discrete-mathematics": () => import("./14-discrete-mathematics"),
  "15-web-technology": () => import("./15-web-technology"),
  "16-internet-of-things": () => import("./16-internet-of-things"),
  "17-cyber-security": () => import("./17-cyber-security"),
  "18-cloud-computing": () => import("./18-cloud-computing"),
  "19-information-security": () => import("./19-information-security"),
  "20-big-data": () => import("./20-big-data"),
  "21-data-center": () => import("./21-data-center"),
  "22-compiler-design": () => import("./22-compiler-design"),
  "23-automata-theory": () => import("./23-automata-theory"),
  "24-vlsi": () => import("./24-vlsi"),
  "25-artificial-intelligence": () => import("./25-artificial-intelligence"),
  "26-e-commerce-and-digital-marketing": () =>
    import("./26-e-commerce-and-digital-marketing"),
  "28-miscellaneous": () => import("./28-miscellaneous"),
  "29-ict-in-banking-sector": () => import("./29-ict-in-banking-sector"),
  "30-numerical-analysis": () => import("./30-numerical-analysis"),
};
