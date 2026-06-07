import { en } from "./dictionaries/en";

/**
 * The canonical shape of a translation dictionary, inferred from the English
 * source. Every other locale must `satisfies Dictionary`, so missing or extra
 * keys are caught at compile time.
 */
export type Dictionary = typeof en;
