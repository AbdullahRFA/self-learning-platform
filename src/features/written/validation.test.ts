import { describe, expect, it } from "vitest";

import {
  isOwnedWrittenPath,
  matchesWrittenFileSignature,
  writtenUploadMetadataSchema,
} from "./validation";

const validFile = {
  chapterSlug: "09-operating-system",
  questionId: "09-wr-01",
  fileName: "answer.pdf",
  contentType: "application/pdf",
  size: 5 * 1024 * 1024,
} as const;

describe("written upload validation", () => {
  it("accepts a supported 5 MB file", () => {
    expect(writtenUploadMetadataSchema.safeParse(validFile).success).toBe(true);
  });
  it("rejects files over 5 MB and unsupported types", () => {
    expect(
      writtenUploadMetadataSchema.safeParse({
        ...validFile,
        size: 5 * 1024 * 1024 + 1,
      }).success,
    ).toBe(false);
    expect(
      writtenUploadMetadataSchema.safeParse({
        ...validFile,
        contentType: "text/html",
        fileName: "answer.html",
      }).success,
    ).toBe(false);
  });
  it("requires extension and MIME agreement", () => {
    expect(
      writtenUploadMetadataSchema.safeParse({
        ...validFile,
        fileName: "answer.png",
      }).success,
    ).toBe(false);
  });
  it("accepts only the user's UUID folder and matching question file", () => {
    const own =
      "123e4567-e89b-12d3-a456-426614174000/123e4567-e89b-12d3-a456-426614174001/09-wr-01.pdf";
    expect(
      isOwnedWrittenPath(
        own,
        "123e4567-e89b-12d3-a456-426614174000",
        "09-wr-01",
      ),
    ).toBe(true);
    expect(
      isOwnedWrittenPath(
        own,
        "223e4567-e89b-12d3-a456-426614174000",
        "09-wr-01",
      ),
    ).toBe(false);
    expect(
      isOwnedWrittenPath(
        own,
        "123e4567-e89b-12d3-a456-426614174000",
        "09-wr-02",
      ),
    ).toBe(false);
    expect(
      isOwnedWrittenPath(
        "../other/09-wr-01.pdf",
        "123e4567-e89b-12d3-a456-426614174000",
        "09-wr-01",
      ),
    ).toBe(false);
  });
  it("checks file signatures instead of trusting the supplied MIME type", () => {
    expect(
      matchesWrittenFileSignature(
        new Uint8Array([37, 80, 68, 70, 45]),
        "application/pdf",
      ),
    ).toBe(true);
    expect(
      matchesWrittenFileSignature(
        new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
        "image/png",
      ),
    ).toBe(true);
    expect(
      matchesWrittenFileSignature(
        new Uint8Array([1, 2, 3, 4, 5]),
        "application/pdf",
      ),
    ).toBe(false);
  });
});
