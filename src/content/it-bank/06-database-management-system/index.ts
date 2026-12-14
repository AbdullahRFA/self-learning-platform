import DatabaseLesson from "./6-1-database";
import RelationshipLesson from "./6-2-degree-of-relationship";
import TransactionLesson from "./6-3-transaction-acid-property";
import FileOrganizationLesson from "./6-4-file-organization";
import SchemaLesson from "./6-5-database-schema";
import ERModelLesson from "./6-6-er-model";
import KeyConstraintsLesson from "./6-7-key-constraints";
import SQLCommandsLesson from "./6-8-sql-commands";
import SQLJoinLesson from "./6-9-sql-join";
import NormalizationLesson from "./6-10-normalization";
import SQLLogicalOperatorsLesson from "./6-11-sql-logical-operators";
import TransactionStatesLesson from "./6-12-states-of-transaction-and-deadlock";
import DatabaseSecurityLesson from "./6-13-database-security";
import DataFlowDiagramLesson from "./6-14-data-flow-diagram";
import CloudDatabaseLesson from "./6-15-cloud-database";
import SQLQueryAnalysisLesson from "./6-16-sql-query-analysis";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = true;
export const lessons = {
  "6-1-database": DatabaseLesson,
  "6-2-degree-of-relationship": RelationshipLesson,
  "6-3-transaction-acid-property": TransactionLesson,
  "6-4-file-organization": FileOrganizationLesson,
  "6-5-database-schema": SchemaLesson,
  "6-6-er-model": ERModelLesson,
  "6-7-key-constraints": KeyConstraintsLesson,
  "6-8-sql-commands": SQLCommandsLesson,
  "6-9-sql-join": SQLJoinLesson,
  "6-10-normalization": NormalizationLesson,
  "6-11-sql-logical-operators": SQLLogicalOperatorsLesson,
  "6-12-states-of-transaction-and-deadlock": TransactionStatesLesson,
  "6-13-database-security": DatabaseSecurityLesson,
  "6-14-data-flow-diagram": DataFlowDiagramLesson,
  "6-15-cloud-database": CloudDatabaseLesson,
  "6-16-sql-query-analysis": SQLQueryAnalysisLesson,
};
export { mcqs, written };
