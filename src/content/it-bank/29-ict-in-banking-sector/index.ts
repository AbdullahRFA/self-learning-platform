import Introduction from "./29-1-introduction";
import ATMCard from "./29-2-atm-card";
import Bitcoin from "./29-3-bitcoin";
import Switching from "./29-4-switching-software";
import AgentBanking from "./29-5-agent-banking";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = true;
export const lessons = {
  "29-1-introduction": Introduction,
  "29-2-atm-card": ATMCard,
  "29-3-bitcoin": Bitcoin,
  "29-4-switching-software": Switching,
  "29-5-agent-banking": AgentBanking,
};
export { mcqs, written };
