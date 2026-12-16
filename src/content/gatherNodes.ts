import type { GatherNode } from "@/domain/profession/gathering";
import type { Localized } from "@/domain/shared/language";
import type { ItemId } from "./items";
import type { SpeciesId } from "./species";

const MINUTE_MS = 60_000;

export interface GatherNodeContent extends GatherNode {
  readonly yield: GatherNode["yield"] & { readonly itemId: ItemId };
  readonly bonus: (NonNullable<GatherNode["bonus"]> & { readonly itemId: ItemId }) | null;
  readonly finds: readonly (GatherNode["finds"][number] & { readonly speciesId: SpeciesId })[];
  /** What the player sees when they face it. */
  readonly name: Localized<string>;
}

/** Kinds of spots to gather from, in the order their professions open them up. */
export const GATHER_NODES = [
  {
    id: "fern-patch",
    profession: "herbalism",
    level: 1,
    xp: 10,
    regrowMs: 4 * MINUTE_MS,
    yield: { itemId: "fern-frond", min: 1, max: 3 },
    bonus: null,
    finds: [],
    name: { en: "a patch of young ferns", fr: "un carré de jeunes fougères" },
  },
  {
    id: "cycad-cone",
    profession: "herbalism",
    level: 3,
    xp: 12,
    regrowMs: 6 * MINUTE_MS,
    yield: { itemId: "cycad-nut", min: 1, max: 2 },
    bonus: null,
    finds: [],
    name: { en: "a cycad heavy with seed", fr: "un cycas chargé de graines" },
  },
  {
    id: "horsetail-bed",
    profession: "herbalism",
    level: 6,
    xp: 16,
    regrowMs: 5 * MINUTE_MS,
    yield: { itemId: "horsetail-stem", min: 1, max: 3 },
    bonus: { itemId: "fern-frond", chance: 0.2 },
    finds: [],
    name: { en: "a bed of horsetails", fr: "un lit de prêles" },
  },
  {
    id: "cone-flower",
    profession: "herbalism",
    level: 10,
    xp: 20,
    regrowMs: 6 * MINUTE_MS,
    yield: { itemId: "cone-flower-bud", min: 1, max: 2 },
    bonus: null,
    finds: [],
    name: { en: "a cone-flower in bud", fr: "une fleur-cône en bouton" },
  },
  {
    id: "emberroot-tuft",
    profession: "herbalism",
    level: 14,
    xp: 26,
    regrowMs: 8 * MINUTE_MS,
    yield: { itemId: "emberroot", min: 1, max: 2 },
    bonus: null,
    finds: [],
    name: { en: "a red tuft of emberroot", fr: "une touffe rouge de braiseracine" },
  },
  {
    id: "forkfern-bush",
    profession: "herbalism",
    level: 16,
    xp: 30,
    regrowMs: 8 * MINUTE_MS,
    yield: { itemId: "forkfern-leaf", min: 1, max: 3 },
    bonus: null,
    finds: [],
    name: { en: "a bush of forkfern", fr: "un buisson de fourchefougère" },
  },
  {
    id: "flint-nodule",
    profession: "mining",
    level: 1,
    xp: 10,
    regrowMs: 4 * MINUTE_MS,
    yield: { itemId: "flint", min: 1, max: 3 },
    bonus: null,
    finds: [],
    name: { en: "flint nodules in the chalk", fr: "des rognons de silex dans la craie" },
  },
  {
    id: "amber-seam",
    profession: "mining",
    level: 3,
    xp: 14,
    regrowMs: 6 * MINUTE_MS,
    yield: { itemId: "raw-amber", min: 1, max: 2 },
    bonus: { itemId: "clear-amber", chance: 0.05 },
    finds: [],
    name: { en: "a seam of amber in the rock", fr: "un filon d'ambre dans la roche" },
  },
  {
    id: "obsidian-flow",
    profession: "mining",
    level: 12,
    xp: 24,
    regrowMs: 8 * MINUTE_MS,
    yield: { itemId: "obsidian", min: 1, max: 2 },
    bonus: null,
    finds: [],
    name: { en: "a black flow of obsidian", fr: "une coulée noire d'obsidienne" },
  },
  {
    id: "stonewood-log",
    profession: "mining",
    level: 16,
    xp: 30,
    regrowMs: 8 * MINUTE_MS,
    yield: { itemId: "stonewood", min: 1, max: 2 },
    bonus: null,
    finds: [],
    name: { en: "a fallen trunk turned to stone", fr: "un tronc tombé changé en pierre" },
  },
  {
    id: "bone-bed",
    profession: "digging",
    level: 1,
    xp: 12,
    regrowMs: 6 * MINUTE_MS,
    yield: { itemId: "bone-shard", min: 1, max: 2 },
    bonus: null,
    finds: [
      { speciesId: "coelophysis", weight: 35 },
      { speciesId: "plateosaurus", weight: 30 },
      { speciesId: "desmatosuchus", weight: 20 },
      { speciesId: "mastodonsaurus", weight: 15 },
    ],
    name: { en: "a bed of crumbling bone", fr: "un lit d'os qui s'effrite" },
  },
  {
    id: "shale-bank",
    profession: "digging",
    level: 6,
    xp: 18,
    regrowMs: 8 * MINUTE_MS,
    yield: { itemId: "shale-flake", min: 1, max: 2 },
    bonus: null,
    finds: [
      { speciesId: "hyneria", weight: 25 },
      { speciesId: "ichthyostega", weight: 20 },
      { speciesId: "tiktaalik", weight: 15 },
      { speciesId: "acanthostega", weight: 10 },
      { speciesId: "arthropleura", weight: 10 },
      { speciesId: "meganeura", weight: 8 },
      { speciesId: "pulmonoscorpius", weight: 7 },
      { speciesId: "dunkleosteus", weight: 5 },
    ],
    name: { en: "a bank of layered shale", fr: "un talus de schiste feuilleté" },
  },
  {
    id: "ash-bed",
    profession: "digging",
    level: 8,
    xp: 22,
    regrowMs: 8 * MINUTE_MS,
    yield: { itemId: "bone-shard", min: 1, max: 3 },
    bonus: null,
    finds: [
      { speciesId: "dimetrodon", weight: 35 },
      { speciesId: "edaphosaurus", weight: 30 },
      { speciesId: "moschops", weight: 20 },
      { speciesId: "gorgonops", weight: 15 },
    ],
    name: { en: "a cliff of layered ash", fr: "une falaise de cendres en couches" },
  },
  {
    id: "dark-reef-stone",
    profession: "digging",
    level: 9,
    xp: 22,
    regrowMs: 8 * MINUTE_MS,
    yield: { itemId: "shell-grit", min: 1, max: 2 },
    bonus: null,
    finds: [
      { speciesId: "cameroceras", weight: 35 },
      { speciesId: "pterygotus", weight: 25 },
      { speciesId: "jaekelopterus", weight: 15 },
      { speciesId: "cladoselache", weight: 15 },
      { speciesId: "helicoprion", weight: 10 },
    ],
    name: {
      en: "a block of the dark stone under the spirals",
      fr: "un bloc de la pierre sombre sous les spirales",
    },
  },
  {
    id: "page-stone-ledge",
    profession: "digging",
    level: 10,
    xp: 24,
    regrowMs: 8 * MINUTE_MS,
    yield: { itemId: "stone-page", min: 1, max: 2 },
    bonus: null,
    finds: [
      { speciesId: "anomalocaris", weight: 25 },
      { speciesId: "opabinia", weight: 25 },
      { speciesId: "hallucigenia", weight: 20 },
      { speciesId: "pikaia", weight: 15 },
      { speciesId: "paradoxides", weight: 15 },
    ],
    name: {
      en: "a ledge of grey stone that splits into pages",
      fr: "une corniche de pierre grise qui se fend en pages",
    },
  },
  {
    id: "swimmer-bones",
    profession: "digging",
    level: 12,
    xp: 26,
    regrowMs: 8 * MINUTE_MS,
    yield: { itemId: "swimmer-disc", min: 1, max: 2 },
    bonus: null,
    finds: [
      { speciesId: "mixosaurus", weight: 35 },
      { speciesId: "nothosaurus", weight: 30 },
      { speciesId: "placodus", weight: 20 },
      { speciesId: "cymbospondylus", weight: 15 },
    ],
    name: {
      en: "a band of swimmers' bones in the cliff",
      fr: "une bande d'os de nageurs dans la falaise",
    },
  },
] as const satisfies readonly GatherNodeContent[];

export type GatherNodeId = (typeof GATHER_NODES)[number]["id"];

const byId: ReadonlyMap<string, GatherNodeContent> = new Map(
  GATHER_NODES.map((node): [string, GatherNodeContent] => [node.id, node]),
);

export const findGatherNode = (id: string): GatherNodeContent | undefined => byId.get(id);
