import { z } from "zod";

export const writtenUploadMetadataSchema = z
  .object({
    chapterSlug: z.string().min(1).max(80),
    questionId: z.string().regex(/^\d{2}-wr-\d{2}$/),
    fileName: z.string().min(1).max(255),
    contentType: z.enum([
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ]),
    size: z
      .number()
      .int()
      .positive()
      .max(5 * 1024 * 1024),
  })
  .refine(
    (file) =>
      file.fileName.toLowerCase().endsWith(
        `.${new Map([
          ["image/jpeg", "jpg"],
          ["image/png", "png"],
          ["image/webp", "webp"],
          ["application/pdf", "pdf"],
        ]).get(file.contentType)}`,
      ),
    { message: "File extension does not match its content type." },
  );

export const writtenSubmitSchema = z.object({
  chapterSlug: z.string().min(1).max(80),
  answers: z.record(z.string(), z.string().max(20000)),
  files: z.record(z.string(), z.array(z.string().max(500)).max(4)),
  timeTakenSeconds: z.number().int().min(0).max(86400),
});

export const writtenGradeSchema = z.object({
  attemptId: z.string().uuid(),
  scores: z.record(z.string(), z.array(z.number().int().min(0).max(10))),
});

export function isOwnedWrittenPath(
  path: string,
  userId: string,
  questionId: string,
) {
  const parts = path.split("/");
  return (
    parts.length === 3 &&
    parts[0] === userId &&
    /^[0-9a-f-]{36}$/i.test(parts[1] ?? "") &&
    (parts[2] ?? "").startsWith(`${questionId}.`) &&
    /\.(jpg|png|webp|pdf)$/.test(parts[2] ?? "")
  );
}

export function matchesWrittenFileSignature(
  bytes: Uint8Array,
  contentType: string,
) {
  if (contentType === "application/pdf")
    return (
      bytes.length >= 5 && String.fromCharCode(...bytes.slice(0, 5)) === "%PDF-"
    );
  if (contentType === "image/png")
    return (
      bytes.length >= 8 &&
      [137, 80, 78, 71, 13, 10, 26, 10].every(
        (byte, index) => bytes[index] === byte,
      )
    );
  if (contentType === "image/jpeg")
    return (
      bytes.length >= 3 &&
      bytes[0] === 255 &&
      bytes[1] === 216 &&
      bytes[2] === 255
    );
  if (contentType === "image/webp")
    return (
      bytes.length >= 12 &&
      String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
    );
  return false;
}
