import CyberSecurity from "./17-1-cyber-security";
import CyberAttacks from "./17-2-types-of-cyber-attacks";
import CyberAttackers from "./17-3-types-of-cyber-attackers";
import DigitalSignature from "./17-4-digital-signature";
import Encryption from "./17-5-encryption-and-decryption";
import Algorithms from "./17-6-algorithms";
import { mcqs } from "./mcq-bank";
import { written } from "./written-bank";

export const contentComplete = true;
export const lessons = {
  "17-1-cyber-security": CyberSecurity,
  "17-2-types-of-cyber-attacks": CyberAttacks,
  "17-3-types-of-cyber-attackers": CyberAttackers,
  "17-4-digital-signature": DigitalSignature,
  "17-5-encryption-and-decryption": Encryption,
  "17-6-algorithms": Algorithms,
};
export { mcqs, written };
