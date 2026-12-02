import type { SpeciesId } from "../../../src/content/species";
import type { CreatureArt } from "./painter";
import { stegosaurus } from "./stegosaurus";
import { baryonyx } from "./baryonyx";
import { parasaurolophus } from "./parasaurolophus";
import { compsognathus } from "./compsognathus";
import { pteranodon } from "./pteranodon";
import { protoceratops } from "./protoceratops";
import { ankylosaurus } from "./ankylosaurus";
import { cryolophosaurus } from "./cryolophosaurus";
import { dimetrodon } from "./dimetrodon";

/** Typed by species id, so a species without art does not compile. */
export const CREATURE_ART: Readonly<Record<SpeciesId, CreatureArt>> = {
  stegosaurus,
  baryonyx,
  parasaurolophus,
  compsognathus,
  pteranodon,
  protoceratops,
  ankylosaurus,
  cryolophosaurus,
  dimetrodon,
};
