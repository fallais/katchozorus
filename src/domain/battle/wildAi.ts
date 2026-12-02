import type { Catalog } from "../catalog";
import type { Creature } from "../creature/creature";
import { effectiveness } from "../creature/creatureType";
import { pickWeighted, type Rng } from "../shared/random";
import { affordableMoves } from "./battle";
import { AFFINITY_BONUS } from "./damage";

/** Keeps weak or resisted moves possible so wild creatures stay a little unpredictable. */
const MIN_WEIGHT = 10;

/** Picks a move with odds proportional to how much damage it would roughly deal to the target. */
export function chooseWildMove(
  wild: Creature,
  target: Creature,
  catalog: Catalog,
  rng: Rng,
): string {
  const options = affordableMoves(wild, catalog);
  if (options.length === 0) return catalog.exhaustedMoveId;

  const ownTypes = catalog.species(wild.speciesId).types;
  const targetTypes = catalog.species(target.speciesId).types;
  const weighted = options.map((move) => {
    const affinity = move.type !== null && ownTypes.includes(move.type) ? AFFINITY_BONUS : 1;
    const expected = move.power * effectiveness(move.type, targetTypes) * affinity;
    return { id: move.id, weight: Math.max(MIN_WEIGHT, expected) };
  });
  return pickWeighted(rng, weighted).id;
}
