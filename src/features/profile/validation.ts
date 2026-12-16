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

export const avatarUploadSchema = z.object({
  fileName: z.string().min(1).max(255),
  contentType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  size: z.number().int().positive().max(2 * 1024 * 1024),
}).refine((file) => file.fileName.toLowerCase().endsWith(`.${({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as const)[file.contentType]}`), {
  message: "File extension does not match its image type.",
});

export const avatarPathSchema = z.string().max(500);

export function isOwnedAvatarPath(path: string, userId: string) {
  const segments = path.split("/");
  return segments.length === 2 && segments[0] === userId && /^[0-9a-f-]{36}\.(jpg|png|webp)$/.test(segments[1] ?? "");
}

export function matchesAvatarSignature(bytes: Uint8Array, contentType: string) {
  if (contentType === "image/png")
    return bytes.length >= 8 && [137, 80, 78, 71, 13, 10, 26, 10].every((byte, index) => bytes[index] === byte);
  if (contentType === "image/jpeg")
    return bytes.length >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  if (contentType === "image/webp")
    return bytes.length >= 12 && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  return false;
}
