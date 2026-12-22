import { Stuck, type Bot } from "./bot";
import type { EvalWorld } from "../world";

const LURES_TO_CARRY = 10;
const LURES_TO_RESTOCK_AT = 3;
const SALVES_TO_CARRY = 5;
/** Share of the purse a player spends on better lures than the cheapest in one visit. */
const LURE_BUDGET = 0.1;

/** Gathers once from the spots that yield the item, practising the profession first if needed. */
export function obtainByGathering(bot: Bot, world: EvalWorld, itemId: string): void {
  const nodes = gatherNodesFor(world, itemId);
  const easiest = nodes.reduce<(typeof nodes)[number] | undefined>(
    (best, node) => (best === undefined || node.level < best.level ? node : best),
    undefined,
  );
  if (easiest === undefined) throw new Stuck(`Nothing yields ${itemId}`);
  bot.trainProfession(easiest.profession, easiest.level);
  const skill = bot.professionLevel(easiest.profession);
  bot.gatherFrom(new Set(nodes.filter((node) => node.level <= skill).map((node) => node.id)));
}

/** Digs once where the species can turn up in stone, or anywhere for `null`, practising first if needed. */
export function digFor(bot: Bot, world: EvalWorld, speciesId: string | null): void {
  const sites = placedNodes(world).filter(
    (node) =>
      node.profession === "digging" &&
      (speciesId === null || node.finds.some((find) => find.speciesId === speciesId)),
  );
  const easiest = Math.min(...sites.map((node) => node.level));
  if (!Number.isFinite(easiest)) throw new Stuck(`Nowhere to dig up ${speciesId ?? "anything"}`);
  bot.trainProfession("digging", easiest);
  const skill = bot.professionLevel("digging");
  bot.gatherFrom(new Set(sites.filter((node) => node.level <= skill).map((node) => node.id)));
}

function placedNodes(world: EvalWorld) {
  const ids = new Set(
    [...world.maps.values()].flatMap((map) => map.gatherSpots.map((spot) => spot.nodeId)),
  );
  return [...ids].map((id) => world.catalog.gatherNode(id));
}

function gatherNodesFor(world: EvalWorld, itemId: string) {
  return placedNodes(world).filter((node) => node.yield.itemId === itemId);
}

/** Makes the item once, gathering what it needs and practising the profession first if needed. */
export function craftOnce(bot: Bot, world: EvalWorld, itemId: string): void {
  const recipe = world.catalog.allRecipes.find((candidate) => candidate.output.itemId === itemId);
  if (recipe === undefined) throw new Stuck(`No recipe makes ${itemId}`);
  bot.trainProfession(recipe.profession, recipe.level);
  for (const [ingredient, needed] of Object.entries(recipe.ingredients)) {
    while (bot.count(ingredient) < needed) obtain(bot, world, ingredient);
  }
  bot.craft(recipe.id);
}

/** Gets one more of an item by whatever means the game offers: gathering, crafting or buying. */
export function obtain(bot: Bot, world: EvalWorld, itemId: string): void {
  if (gatherNodesFor(world, itemId).length > 0) {
    obtainByGathering(bot, world, itemId);
    return;
  }
  const before = bot.count(itemId);
  if (bot.buy(itemId, 1) > 0 && bot.count(itemId) > before) return;
  if (world.catalog.allRecipes.some((recipe) => recipe.output.itemId === itemId)) {
    craftOnce(bot, world, itemId);
    return;
  }
  throw new Stuck(`No way to get ${itemId}`);
}

/**
 * Tops the bag up with lures before going out to tame: bought from a trader when the purse allows,
 * made from gathered amber and flint otherwise.
 */
export function stockLures(bot: Bot, world: EvalWorld): void {
  if (bot.lures() >= LURES_TO_RESTOCK_AT) return;
  const { catalog } = world;
  const lures = catalog.allRecipes
    .map((recipe) => recipe.output.itemId)
    .concat(bot.waresOnSale())
    .filter((itemId) => catalog.item(itemId).effect.kind === "lure");
  const cheapest = [...new Set(lures)].sort(
    (a, b) => catalog.item(a).price - catalog.item(b).price,
  );
  const wanted = LURES_TO_CARRY - bot.lures();
  const budget = bot.session.data.money * LURE_BUDGET;
  const comfortable = cheapest.filter((itemId) => catalog.item(itemId).price * wanted <= budget);
  for (const itemId of [...comfortable.reverse(), ...cheapest]) {
    if (bot.buy(itemId, LURES_TO_CARRY - bot.lures()) > 0) return;
  }
  const recipe = catalog.allRecipes
    .filter((candidate) => catalog.item(candidate.output.itemId).effect.kind === "lure")
    .sort((a, b) => a.level - b.level)[0];
  if (recipe === undefined) throw new Stuck("No lures left, none affordable and none to make");
  while (bot.lures() < LURES_TO_RESTOCK_AT) {
    bot.madeLures += recipe.output.count;
    craftOnce(bot, world, recipe.output.itemId);
  }
}

/** Tops the bag up with the strongest salve on sale, as far as the purse allows. */
export function stockSalves(bot: Bot, world: EvalWorld): void {
  const salves = [...new Set(bot.waresOnSale())].flatMap((itemId) => {
    const { effect } = world.catalog.item(itemId);
    return effect.kind === "restoreHp" ? [{ itemId, amount: effect.amount }] : [];
  });
  salves.sort((a, b) => b.amount - a.amount);
  for (const { itemId } of salves) {
    const missing = SALVES_TO_CARRY - bot.count(itemId);
    if (missing <= 0 || bot.buy(itemId, missing) > 0) return;
  }
}
