import { ashmereWoods } from "./ashmereWoods";
import { emberstrand } from "./emberstrand";
import { fernhollowCave } from "./fernhollowCave";
import { greypineHeights } from "./greypineHeights";
import { hornfield } from "./hornfield";
import { flamingCliffs } from "./flamingCliffs";
import { greatriver } from "./greatriver";
import { lastwaterBasin } from "./lastwaterBasin";
import { longneckPlains } from "./longneckPlains";
import { longnightForest } from "./longnightForest";
import { mirefen } from "./mirefen";
import { laramidiaSketches } from "./laramidia";
import { redcragBadlands } from "./redcragBadlands";
import { chalkCoast } from "./chalkCoast";
import { cinderGate } from "./cinderGate";
import { redbedFlats } from "./redbedFlats";
import { monsoonFens } from "./monsoonFens";
import { tethysShallows } from "./tethysShallows";
import { panthalassaReach } from "./panthalassaReach";
import { dryHeart } from "./dryHeart";
import { fernwallHighlands } from "./fernwallHighlands";
import { firstWall } from "./firstWall";
import { paintedHollow } from "./paintedHollow";
import { saltreefCoast } from "./saltreefCoast";
import { smokeRoad } from "./smokeRoad";
import { steppingIsles } from "./steppingIsles";
import { stillwaterLagoon } from "./stillwaterLagoon";
import { tidewalkIsle } from "./tidewalkIsle";
import { verdantHollow } from "./verdantHollow";
import { wealdwood } from "./wealdwood";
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
  steppingIsles(),
  chalkCoast(),
  wealdwood(),
  longnightForest(),
  hornfield(),
  flamingCliffs(),
  greatriver(),
  dryHeart(),
  fernwallHighlands(),
  firstWall(),
  longneckPlains(),
  greypineHeights(),
  stillwaterLagoon(),
  tidewalkIsle(),
  lastwaterBasin(),
  ashmereWoods(),
  emberstrand(),
  ...laramidiaSketches(),
];
