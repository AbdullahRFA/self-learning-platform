import { describe, expect, it } from "vitest";

import { safeInternalPath } from "./safe-redirect";

describe("safeInternalPath", () => {
  it("allows an internal route including query and fragment", () => {
    expect(safeInternalPath("/analytics?range=month#recent")).toBe("/analytics?range=month#recent");
  });

  it.each(["https://evil.example", "//evil.example/path", "/\\evil.example", "dashboard", ""]) (
    "rejects unsafe path %s",
    (value) => expect(safeInternalPath(value)).toBe("/dashboard"),
  );

  it("supports an explicit fallback", () => {
    expect(safeInternalPath("//evil.example", "/login")).toBe("/login");
  });
});
