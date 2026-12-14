import DatabaseLesson from "./6-1-database";
import RelationshipLesson from "./6-2-degree-of-relationship";
import TransactionLesson from "./6-3-transaction-acid-property";
import FileOrganizationLesson from "./6-4-file-organization";
import SchemaLesson from "./6-5-database-schema";
import ERModelLesson from "./6-6-er-model";
import KeyConstraintsLesson from "./6-7-key-constraints";
import SQLCommandsLesson from "./6-8-sql-commands";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = false;
export const lessons = {
  "6-1-database": DatabaseLesson,
  "6-2-degree-of-relationship": RelationshipLesson,
  "6-3-transaction-acid-property": TransactionLesson,
  "6-4-file-organization": FileOrganizationLesson,
  "6-5-database-schema": SchemaLesson,
  "6-6-er-model": ERModelLesson,
  "6-7-key-constraints": KeyConstraintsLesson,
  "6-8-sql-commands": SQLCommandsLesson,
};
export { mcqs, written };
