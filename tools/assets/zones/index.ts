import { ashmereWoods } from "./ashmereWoods";
import { emberstrand } from "./emberstrand";
import { fernhollowCave } from "./fernhollowCave";
import { greypineHeights } from "./greypineHeights";
import { lastwaterBasin } from "./lastwaterBasin";
import { longneckPlains } from "./longneckPlains";
import { mirefen } from "./mirefen";
import { pangaeaSketches } from "./pangaea";
import { redcragBadlands } from "./redcragBadlands";
import { cinderGate } from "./cinderGate";
import { redbedFlats } from "./redbedFlats";
import { monsoonFens } from "./monsoonFens";
import { tethysShallows } from "./tethysShallows";
import { panthalassaReach } from "./panthalassaReach";
import { dryHeart } from "./dryHeart";
import { paintedHollow } from "./paintedHollow";
import { saltreefCoast } from "./saltreefCoast";
import { smokeRoad } from "./smokeRoad";
import { stillwaterLagoon } from "./stillwaterLagoon";
import { tidewalkIsle } from "./tidewalkIsle";
import { verdantHollow } from "./verdantHollow";
import type { ZoneBlueprint } from "./zone";

export const ZONES: readonly ZoneBlueprint[] = [
  verdantHollow(),
  fernhollowCave(),
  mirefen(),
  saltreefCoast(),
  redcragBadlands(),
  smokeRoad(),
  cinderGate(),
  paintedHollow(),
  redbedFlats(),
  monsoonFens(),
  tethysShallows(),
  panthalassaReach(),
  dryHeart(),
  longneckPlains(),
  greypineHeights(),
  stillwaterLagoon(),
  tidewalkIsle(),
  lastwaterBasin(),
  ashmereWoods(),
  emberstrand(),
  ...pangaeaSketches(),
];
