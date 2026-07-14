import {
  navLinks,
  principles,
  profileSignals,
  projects,
  socials,
  stats,
  toolkitGroups,
} from "@/data/portfolio";
import { en } from "@/i18n/dictionaries/en";
import { vi } from "@/i18n/dictionaries/vi";

type AlignmentMismatch = { name: string; structural: number; dictionary: number };

const locales = { en, vi } as const;

function collectMismatches(): AlignmentMismatch[] {
  const mismatches: AlignmentMismatch[] = [];
  for (const [locale, dict] of Object.entries(locales)) {
    const pairs: AlignmentMismatch[] = [
      {
        name: `${locale}: stats ↔ proof.stats`,
        structural: stats.length,
        dictionary: dict.proof.stats.length,
      },
      {
        name: `${locale}: projects ↔ projects.items`,
        structural: projects.length,
        dictionary: dict.projects.items.length,
      },
      {
        name: `${locale}: toolkitGroups ↔ toolkit.groups`,
        structural: toolkitGroups.length,
        dictionary: dict.toolkit.groups.length,
      },
      {
        name: `${locale}: principles ↔ approach.principles`,
        structural: principles.length,
        dictionary: dict.approach.principles.length,
      },
      {
        name: `${locale}: profileSignals ↔ about.signalLabels`,
        structural: profileSignals.length,
        dictionary: dict.about.signalLabels.length,
      },
      {
        name: `${locale}: navLinks ↔ nav.links`,
        structural: navLinks.length,
        dictionary: dict.nav.links.length,
      },
      {
        name: `${locale}: socials ↔ socialLabels`,
        structural: socials.length,
        dictionary: dict.socialLabels.length,
      },
    ];
    mismatches.push(...pairs.filter((p) => p.structural !== p.dictionary));
  }
  return mismatches;
}

const mismatches = collectMismatches();
if (mismatches.length > 0) {
  throw new Error(
    "i18n alignment violated (portfolio.ts array vs dictionary array lengths differ):\n" +
      mismatches
        .map((m) => `  ${m.name}: structural=${m.structural} dictionary=${m.dictionary}`)
        .join("\n"),
  );
}

export {};
