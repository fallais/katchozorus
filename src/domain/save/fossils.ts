import type { Species } from "../creature/species";
import type { DexRecord } from "./saveData";

/** Notes a creature found kept in stone; finding the same creature again changes nothing. */
export function recordFossil(dex: DexRecord, speciesId: string): DexRecord {
  if (Object.hasOwn(dex.fossils, speciesId)) return dex;
  return { ...dex, fossils: { ...dex.fossils, [speciesId]: "found" } };
}

/** Finds the stone-reader has not read to the player yet, in the order they were dug up. */
export function unreadFossils(dex: DexRecord): readonly string[] {
  return Object.entries(dex.fossils)
    .filter(([, state]) => state === "found")
    .map(([speciesId]) => speciesId);
}

export function markFossilsRead(dex: DexRecord): DexRecord {
  if (unreadFossils(dex).length === 0) return dex;
  return {
    ...dex,
    fossils: Object.fromEntries(Object.keys(dex.fossils).map((id) => [id, "read" as const])),
  };
}

/** Every creature found kept in stone, oldest first, as the rock would stack them. */
export function fossilListings(allSpecies: readonly Species[], dex: DexRecord): readonly Species[] {
  return allSpecies
    .filter((species) => Object.hasOwn(dex.fossils, species.id))
    .sort((a, b) => b.dex.period.fromMa - a.dex.period.fromMa || a.dexNumber - b.dexNumber);
}
