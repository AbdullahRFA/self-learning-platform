import { describe, expect, it } from "vitest";

import { emailSchema, loginSchema, passwordSchema, registerSchema } from "./schemas";

describe("email auth schemas", () => {
  it("accepts a valid registration and trims the name", () => {
    expect(registerSchema.parse({ fullName: "  Samira Khan ", email: "samira@example.com", password: "study-safe-123" }))
      .toEqual({ fullName: "Samira Khan", email: "samira@example.com", password: "study-safe-123" });
  });

  it("rejects short passwords and invalid email addresses", () => {
    expect(registerSchema.safeParse({ fullName: "Samira Khan", email: "not-an-email", password: "short" }).success).toBe(false);
    expect(emailSchema.safeParse({ email: "not-an-email" }).success).toBe(false);
  });

  it("requires matching reset passwords", () => {
    expect(passwordSchema.safeParse({ password: "long-enough-password", confirmPassword: "different-password" }).success).toBe(false);
    expect(passwordSchema.safeParse({ password: "long-enough-password", confirmPassword: "long-enough-password" }).success).toBe(true);
  });

  it("allows an optional login redirect", () => {
    expect(loginSchema.safeParse({ email: "samira@example.com", password: "pass", next: "/analytics" }).success).toBe(true);
    expect(loginSchema.safeParse({ email: "samira@example.com", password: "pass" }).success).toBe(true);
  });
});
