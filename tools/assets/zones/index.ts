import { mirefen } from "./mirefen";
import { redcragBadlands } from "./redcragBadlands";
import { saltreefCoast } from "./saltreefCoast";
import { verdantHollow } from "./verdantHollow";
import type { ZoneBlueprint } from "./zone";

export const ZONES: readonly ZoneBlueprint[] = [
  verdantHollow(),
  mirefen(),
  saltreefCoast(),
  redcragBadlands(),
];
