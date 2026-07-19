import { describe, expect, test } from "vitest";
import { assertBlogLocaleParity } from "@/lib/blogParity";

describe("assertBlogLocaleParity", () => {
  test("allows the same slugs in different ordering", () => {
    expect(() =>
      assertBlogLocaleParity(["beta", "alpha"], ["alpha", "beta"]),
    ).not.toThrow();
  });

  test("reports a slug missing from Vietnamese", () => {
    expect(() => assertBlogLocaleParity(["alpha", "beta"], ["alpha"])).toThrow(
      "Missing Vietnamese slugs: beta.",
    );
  });

  test("reports a slug missing from English", () => {
    expect(() => assertBlogLocaleParity(["alpha"], ["alpha", "beta"])).toThrow(
      "Missing English slugs: beta.",
    );
  });

  test("reports drift in both directions in sorted order", () => {
    expect(() =>
      assertBlogLocaleParity(["zulu", "english-only"], ["vietnamese-only", "alpha"]),
    ).toThrow(
      "Missing Vietnamese slugs: english-only, zulu. Missing English slugs: alpha, vietnamese-only.",
    );
  });

  test("reports duplicate slugs deterministically", () => {
    expect(() =>
      assertBlogLocaleParity(["zulu", "alpha", "zulu", "alpha"], ["alpha", "zulu"]),
    ).toThrow("Duplicate English slugs: alpha, zulu.");
    expect(() =>
      assertBlogLocaleParity(["alpha", "zulu"], ["zulu", "alpha", "zulu", "alpha"]),
    ).toThrow("Duplicate Vietnamese slugs: alpha, zulu.");
  });

  test("rejects an empty slug in either collection", () => {
    expect(() => assertBlogLocaleParity([""], [])).toThrow(
      "English collection contains an empty slug.",
    );
    expect(() => assertBlogLocaleParity([], [""])).toThrow(
      "Vietnamese collection contains an empty slug.",
    );
  });

  test("allows two empty collections", () => {
    expect(() => assertBlogLocaleParity([], [])).not.toThrow();
  });
});
