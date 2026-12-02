import type { Species } from "../creature/species";
import type { DexRecord } from "./saveData";

export type DexStatus = "unknown" | "seen" | "caught";

export interface DexListing {
  readonly species: Species;
  readonly status: DexStatus;
}

export function dexStatus(dex: DexRecord, speciesId: string): DexStatus {
  if (dex.caught.includes(speciesId)) return "caught";
  return dex.seen.includes(speciesId) ? "seen" : "unknown";
}

/** Every species in dex order, so unknown ones still leave a numbered gap to fill. */
export function dexListings(allSpecies: readonly Species[], dex: DexRecord): readonly DexListing[] {
  return [...allSpecies]
    .sort((a, b) => a.dexNumber - b.dexNumber)
    .map((species) => ({ species, status: dexStatus(dex, species.id) }));
}

export function dexTotals(dex: DexRecord): { readonly seen: number; readonly caught: number } {
  return { seen: dex.seen.length, caught: dex.caught.length };
}
