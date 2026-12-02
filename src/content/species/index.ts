import { stegosaurus } from "./stegosaurus";
import { baryonyx } from "./baryonyx";
import { parasaurolophus } from "./parasaurolophus";
import { compsognathus } from "./compsognathus";
import { pteranodon } from "./pteranodon";
import { protoceratops } from "./protoceratops";
import { ankylosaurus } from "./ankylosaurus";
import { cryolophosaurus } from "./cryolophosaurus";
import { dimetrodon } from "./dimetrodon";

/** Every species in dex order. Each one lives in its own file next to this one. */
export const SPECIES = [
  stegosaurus,
  baryonyx,
  parasaurolophus,
  compsognathus,
  pteranodon,
  protoceratops,
  ankylosaurus,
  cryolophosaurus,
  dimetrodon,
] as const;

export type SpeciesId = (typeof SPECIES)[number]["id"];

export const STARTER_SPECIES_IDS = [
  "stegosaurus",
  "baryonyx",
  "parasaurolophus",
] as const satisfies readonly SpeciesId[];
