import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/portfolio";
import "@/i18n/assertAlignment";
import { en } from "@/i18n/dictionaries/en";
import { vi } from "@/i18n/dictionaries/vi";

const publicDir = path.join(process.cwd(), "public");

describe("portfolio data and i18n integrity", () => {
  it("keeps project metadata aligned with EN and VI dictionaries", () => {
    expect(projects.length).toBeGreaterThanOrEqual(5);
    expect(en.projects.items).toHaveLength(projects.length);
    expect(vi.projects.items).toHaveLength(projects.length);
    expect(projects[0]?.id).toBe("bencode");
    expect(en.projects.items[0]?.title).toBe("BenCode");
    expect(vi.projects.items[0]?.title).toBe("BenCode");
  });

  it("points every configured project image to an existing public asset", () => {
    for (const project of projects) {
      if (!project.imageSrc) continue;
      const assetPath = path.join(publicDir, project.imageSrc.replace(/^\/+/, ""));
      expect(existsSync(assetPath), `Missing asset: ${project.imageSrc}`).toBe(true);
    }
  });

  it("uses valid https URLs for all project links", () => {
    for (const project of projects) {
      if (!project.links) continue;
      for (const url of Object.values(project.links)) {
        if (!url) continue;
        expect(url).toMatch(/^https:\/\//);
      }
    }
  });

  it("does not ship bracketed placeholder copy in testimonials", () => {
    for (const dict of [en, vi]) {
      for (const item of dict.testimonials.items) {
        expect(item.quote.trim()).not.toMatch(/^\[/);
        expect(item.author.trim()).not.toMatch(/^\[/);
      }
    }
  });
});
