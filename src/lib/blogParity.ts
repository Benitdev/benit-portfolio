function sorted(values: Set<string>): string[] {
  return Array.from(values).sort();
}

function duplicateSlugs(slugs: readonly string[]): string[] {
  const counts = new Map<string, number>();
  for (const slug of slugs) {
    counts.set(slug, (counts.get(slug) ?? 0) + 1);
  }

  return sorted(new Set(Array.from(counts).filter(([, count]) => count > 1).map(([slug]) => slug)));
}

export function assertBlogLocaleParity(
  englishSlugs: readonly string[],
  vietnameseSlugs: readonly string[],
): void {
  const english = new Set(englishSlugs);
  const vietnamese = new Set(vietnameseSlugs);
  const errors: string[] = [];

  if (english.has("")) {
    errors.push("English collection contains an empty slug.");
  }
  if (vietnamese.has("")) {
    errors.push("Vietnamese collection contains an empty slug.");
  }

  const englishDuplicates = duplicateSlugs(englishSlugs);
  if (englishDuplicates.length) {
    errors.push(`Duplicate English slugs: ${englishDuplicates.join(", ")}.`);
  }

  const vietnameseDuplicates = duplicateSlugs(vietnameseSlugs);
  if (vietnameseDuplicates.length) {
    errors.push(`Duplicate Vietnamese slugs: ${vietnameseDuplicates.join(", ")}.`);
  }

  const missingInVietnamese = sorted(new Set(englishSlugs.filter((slug) => !vietnamese.has(slug))));
  if (missingInVietnamese.length) {
    errors.push(`Missing Vietnamese slugs: ${missingInVietnamese.join(", ")}.`);
  }

  const missingInEnglish = sorted(new Set(vietnameseSlugs.filter((slug) => !english.has(slug))));
  if (missingInEnglish.length) {
    errors.push(`Missing English slugs: ${missingInEnglish.join(", ")}.`);
  }

  if (errors.length) {
    throw new Error(`Blog locale parity check failed: ${errors.join(" ")}`);
  }
}
