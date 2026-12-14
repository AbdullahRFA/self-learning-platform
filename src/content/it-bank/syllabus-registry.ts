export interface SubtopicMetadata {
  number: number;
  title: string;
  slug: string;
}

export interface ChapterMetadata {
  number: number;
  title: string;
  slug: string;
  highYield: boolean;
  subtopics: readonly SubtopicMetadata[];
}

export const syllabusRegistry = [
  { number: 01, title: 'Computer Fundamentals', slug: '01-computer-fundamentals', highYield: false, subtopics: [] },
  { number: 02, title: 'Computer Organization & Architecture', slug: '02-computer-organization-and-architecture', highYield: false, subtopics: [] },
  { number: 03, title: 'Programming in C / Computer Programming', slug: '03-c-programming', highYield: true, subtopics: [] },
  { number: 04, title: 'Object-Oriented Programming (OOP)', slug: '04-object-oriented-programming', highYield: false, subtopics: [] },
  { number: 05, title: 'Data Structure and Algorithm', slug: '05-data-structure-and-algorithm', highYield: true, subtopics: [] },
  { number: 06, title: 'Database Management System / Database Systems', slug: '06-database-management-system', highYield: true, subtopics: [] },
  { number: 07, title: 'Data Communication & Computer Networking', slug: '07-data-communication-and-networking', highYield: true, subtopics: [] },
  { number: 08, title: 'Telecommunication', slug: '08-telecommunication', highYield: false, subtopics: [] },
  { number: 09, title: 'Operating System', slug: '09-operating-system', highYield: true, subtopics: [] },
  { number: 10, title: 'Basic Linux', slug: '10-basic-linux', highYield: false, subtopics: [] },
  { number: 11, title: 'Digital Electronics / Digital System / Digital Logic Design', slug: '11-digital-logic-design', highYield: false, subtopics: [] },
  { number: 12, title: 'Microprocessor & Assembly Language', slug: '12-microprocessor-and-assembly-language', highYield: false, subtopics: [] },
  { number: 13, title: 'Software Engineering', slug: '13-software-engineering', highYield: false, subtopics: [] },
  { number: 14, title: 'Discrete Mathematics', slug: '14-discrete-mathematics', highYield: false, subtopics: [] },
  { number: 15, title: 'Web Technology', slug: '15-web-technology', highYield: false, subtopics: [] },
  { number: 16, title: 'Internet of Things (IoT)', slug: '16-internet-of-things', highYield: false, subtopics: [] },
  { number: 17, title: 'Cyber Security', slug: '17-cyber-security', highYield: false, subtopics: [] },
  { number: 18, title: 'Cloud Computing', slug: '18-cloud-computing', highYield: false, subtopics: [] },
  { number: 19, title: 'Information Security', slug: '19-information-security', highYield: false, subtopics: [] },
  { number: 20, title: 'Big Data', slug: '20-big-data', highYield: false, subtopics: [] },
  { number: 21, title: 'Data Center', slug: '21-data-center', highYield: false, subtopics: [] },
  { number: 22, title: 'Compiler Design', slug: '22-compiler-design', highYield: false, subtopics: [] },
  { number: 23, title: 'Automata Theory', slug: '23-automata-theory', highYield: false, subtopics: [] },
  { number: 24, title: 'VLSI', slug: '24-vlsi', highYield: false, subtopics: [] },
  { number: 25, title: 'Artificial Intelligence', slug: '25-artificial-intelligence', highYield: false, subtopics: [] },
  { number: 26, title: 'E-Commerce & Digital Marketing', slug: '26-e-commerce-and-digital-marketing', highYield: false, subtopics: [] },
  { number: 27, title: 'Circuit Analysis', slug: '27-circuit-analysis', highYield: false, subtopics: [] },
  { number: 28, title: 'Miscellaneous', slug: '28-miscellaneous', highYield: false, subtopics: [] },
  { number: 29, title: 'ICT in Banking Sector', slug: '29-ict-in-banking-sector', highYield: false, subtopics: [] },
  { number: 30, title: 'Numerical Analysis', slug: '30-numerical-analysis', highYield: false, subtopics: [] },
] as const satisfies readonly ChapterMetadata[];

export type ChapterSlug = (typeof syllabusRegistry)[number]['slug'];
