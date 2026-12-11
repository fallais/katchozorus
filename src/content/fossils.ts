import type { Localized } from "@/domain/shared/language";
import type { SpeciesId } from "./species";

/** The one who reads finds to the player when they come to talk. */
export const STONE_READER_ID = "maren";

export interface StoneReading {
  readonly before: string;
  readonly after: string;
}

export const STONE_READING: Localized<StoneReading> = {
  en: {
    before: "Stone with shapes in it. Sit down, and let me read them to you.",
    after: "Older than anything that walks today. And the stone kept them for us, all this while.",
  },
  fr: {
    before: "De la pierre avec des formes dedans. Assieds-toi, je vais te les lire.",
    after:
      "Plus vieux que tout ce qui marche aujourd'hui. Et la pierre nous les a gardés, tout ce temps.",
  },
};

/** What the stone-reader sees in each creature that can be dug up. */
const FOSSIL_READINGS: Readonly<Partial<Record<SpeciesId, Localized<string>>>> = {
  coelophysis: {
    en: "A Coelophysis. A hunter no heavier than a child, with bones as hollow as reeds. Where you find one you find a hundred: a river took a whole pack at once.",
    fr: "Un Coelophysis. Un chasseur à peine plus lourd qu'un enfant, aux os creux comme des roseaux. Où l'on en trouve un, on en trouve cent : une rivière a emporté toute une bande d'un coup.",
  },
  plateosaurus: {
    en: "A Plateosaurus. A long-necked plant-eater that walked on its hind legs. Many sank in mud and never climbed out. Its far cousins grew into the giants of the plains.",
    fr: "Un Plateosaurus. Un mangeur de plantes au long cou, qui marchait sur ses pattes arrière. Beaucoup se sont enlisés sans jamais ressortir. Ses lointains cousins sont devenus les géants des plaines.",
  },
  desmatosuchus: {
    en: "A Desmatosuchus. Armour from nose to tail, and two great spikes at the shoulders. It looks like a lizard, but its blood ran closer to the crocodiles'. It grubbed for roots.",
    fr: "Un Desmatosuchus. Cuirassé du museau à la queue, avec deux grandes pointes aux épaules. On dirait un lézard, mais son sang était plus proche de celui des crocodiles. Il fouillait la terre pour les racines.",
  },
  mastodonsaurus: {
    en: "A Mastodonsaurus. A flat head as long as your arm, and two fangs so long they came up through holes in its own snout. It lay in the shallows like a log, and waited.",
    fr: "Un Mastodonsaurus. Une tête plate aussi longue que ton bras, et deux crocs si longs qu'ils traversaient son propre museau. Il attendait dans les hauts-fonds, immobile comme une bûche.",
  },
  hyneria: {
    en: "A Hyneria. A fish as long as two people, with fins like stubby legs. It hunted the warm shallows where the first creatures with legs were learning to crawl, and likely ate a few.",
    fr: "Un Hyneria. Un poisson long comme deux personnes, aux nageoires comme de courtes pattes. Il chassait dans les eaux chaudes où les premières bêtes à pattes apprenaient à ramper, et en mangeait sûrement.",
  },
  ichthyostega: {
    en: "An Ichthyostega. Four legs and a fish's tail. Count the toes on its hind foot: seven. Back then the world had not settled on five.",
    fr: "Un Ichthyostega. Quatre pattes et une queue de poisson. Compte les doigts de sa patte arrière : sept. À l'époque, le monde n'avait pas encore choisi cinq.",
  },
  arthropleura: {
    en: "An Arthropleura. Plates and legs, plates and legs, longer than you are tall. It wandered the old swamp forests eating what had fallen. Nothing that crawls today comes close.",
    fr: "Un Arthropleura. Des plaques et des pattes, des plaques et des pattes, plus long que tu n'es grand. Il errait dans les vieilles forêts des marais en mangeant ce qui tombait. Rien de ce qui rampe aujourd'hui n'en approche.",
  },
  dunkleosteus: {
    en: "A Dunkleosteus. Only the armoured head is left; the rest was soft, and the stone lost it. No teeth: its jaws were blades of bone that sharpened each other with every bite.",
    fr: "Un Dunkleosteus. Seule la tête cuirassée est restée ; le reste était mou, et la pierre l'a perdu. Pas de dents : ses mâchoires étaient des lames d'os qui s'aiguisaient l'une l'autre à chaque morsure.",
  },
};

const readings: ReadonlyMap<string, Localized<string> | undefined> = new Map(
  Object.entries(FOSSIL_READINGS),
);

export const findFossilReading = (speciesId: string): Localized<string> | undefined =>
  readings.get(speciesId);
