import { describe, expect, it } from "vitest";
import { getSiteUrl } from "./site-url";

describe("getSiteUrl", () => {
  it("uses NEXT_PUBLIC_SITE_URL when configured", () => {
    expect(getSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://study.example/" })).toBe(
      "https://study.example",
    );
  });

  it("uses the production project domain for production deployments", () => {
    expect(
      getSiteUrl({
        VERCEL_ENV: "production",
        VERCEL_PROJECT_PRODUCTION_URL: "study.vercel.app",
        VERCEL_URL: "study-random.vercel.app",
      }),
    ).toBe("https://study.vercel.app");
  });

  it("uses the unique deployment domain for preview deployments", () => {
    expect(
      getSiteUrl({
        VERCEL_ENV: "preview",
        VERCEL_URL: "study-preview.vercel.app",
      }),
    ).toBe("https://study-preview.vercel.app");
  });

  it("falls back to localhost", () => {
    expect(getSiteUrl({})).toBe("http://localhost:3000");
  });
});
