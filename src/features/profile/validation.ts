import { z } from "zod";

export const profileSchema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name.").max(100),
  targetExam: z.enum([
    "Bangladesh Bank Assistant Programmer",
    "Bangladesh Bank Assistant Maintenance Engineer",
    "Bangladesh Bank Senior Officer–IT",
    "Combined Bank Officer IT",
    "Combined Bank Senior Officer IT",
    "Combined Bank General",
  ]),
});

export type TargetExam = z.infer<typeof profileSchema>["targetExam"];

export const targetExams: readonly TargetExam[] = [
  "Bangladesh Bank Assistant Programmer",
  "Bangladesh Bank Assistant Maintenance Engineer",
  "Bangladesh Bank Senior Officer–IT",
  "Combined Bank Officer IT",
  "Combined Bank Senior Officer IT",
  "Combined Bank General",
];
