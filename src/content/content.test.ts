import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CREATURE_TYPES, typeMultiplier } from "@/domain/creature/creatureType";
import { latestMovesAt } from "@/domain/creature/creature";
import { isValidSpan } from "@/domain/creature/geologicTime";
import { MAX_LEVEL } from "@/domain/creature/stats";
import { MAX_PARTY_SIZE } from "@/domain/save/saveData";
import {
  MAX_PROFESSION_LEVEL,
  MIN_PROFESSION_LEVEL,
  SELF_TAUGHT_CAPS,
  teachProfession,
  type ProfessionCaps,
} from "@/domain/profession/profession";
import { LANGUAGES } from "@/domain/shared/language";
import { continentOf } from "@/domain/world/continent";
import { allSlots } from "@/domain/world/encounter";
import { findSpecies } from "./catalog";
import { ENCOUNTER_TABLES } from "./encounters";
import { findFossilReading } from "./fossils";
import { GATHER_NODES } from "./gatherNodes";
import { ITEMS } from "./items";
import { RECIPES } from "./recipes";
import { EXHAUSTED_MOVE_ID, MOVES } from "./moves";
import { NEW_GAME } from "./newGame";
import { CHARACTERS } from "./characters";
import { QUESTS } from "./quests";
import { SET_BATTLES } from "./setBattles";
import { SHOPS } from "./shops";
import { SPECIES, STARTER_SPECIES_IDS } from "./species";
import { findTune, TUNES } from "./tunes";
import { WORLD } from "./world";

const unique = (values: readonly unknown[]) => new Set(values).size === values.length;

describe("species", () => {
  it("have unique ids and contiguous dex numbers", () => {
    expect(unique(SPECIES.map((s) => s.id))).toBe(true);
    expect(SPECIES.map((s) => s.dexNumber)).toEqual(SPECIES.map((_, index) => index + 1));
  });

  it("are each registered from a file of the same name", () => {
    const files = readdirSync(new URL("./species", import.meta.url))
      .filter((file) => file.endsWith(".ts") && !["define.ts", "index.ts"].includes(file))
      .map((file) => file.replace(/\.ts$/, ""));
    expect(files.sort()).toEqual(SPECIES.map((s) => s.id).sort());
  });

  it.each(SPECIES)("$name has ordered growth stages", (species) => {
    const [hatchling, juvenile, adult] = species.stages;
    expect(hatchling.minLevel).toBe(1);
    expect(juvenile.minLevel).toBeGreaterThan(hatchling.minLevel);
    expect(adult.minLevel).toBeGreaterThan(juvenile.minLevel);
    expect(adult.minLevel).toBeLessThanOrEqual(MAX_LEVEL);
  });

  it.each(SPECIES)("$name has a sorted learnset with a move at level 1", (species) => {
    const levels = species.learnset.map((entry) => entry.level);
    expect(levels).toEqual([...levels].sort((a, b) => a - b));
    expect(latestMovesAt(species, 1).length).toBeGreaterThan(0);
    expect(unique(species.learnset.map((entry) => entry.moveId))).toBe(true);
  });

  it.each(SPECIES)("$name only learns known moves, never the exhausted fallback", (species) => {
    const known = new Set<string>(MOVES.map((m) => m.id));
    for (const { moveId } of species.learnset) {
      expect(known.has(moveId)).toBe(true);
      expect(moveId).not.toBe(EXHAUSTED_MOVE_ID);
    }
  });

  it.each(SPECIES)("$name has a valid dex entry and text in every language", (species) => {
    expect(isValidSpan(species.dex.period)).toBe(true);
    expect(species.dex.size.meters).toBeGreaterThan(0);
    expect(species.dex.weightKg).toBeGreaterThan(0);
    for (const language of LANGUAGES) {
      const text = species.text[language];
      expect(text.meaning.trim()).not.toBe("");
      expect(text.description.trim()).not.toBe("");
      expect(text.funFact.trim()).not.toBe("");
    }
  });

  it.each(SPECIES)("$name has sane catch rate, XP yield and types", (species) => {
    expect(species.catchRate).toBeGreaterThan(0);
    expect(species.catchRate).toBeLessThanOrEqual(1);
    expect(species.xpYield).toBeGreaterThan(0);
    expect(unique(species.types)).toBe(true);
  });

  it("covers every creature type", () => {
    const used = new Set(SPECIES.flatMap((s) => s.types));
    expect([...used].sort()).toEqual([...CREATURE_TYPES].sort());
  });

  it("gives the starters a rock-paper-scissors primary type loop", () => {
    const primaries = STARTER_SPECIES_IDS.map((id) => findSpecies(id)?.types[0]);
    expect(primaries).toEqual(["volcanic", "aquatic", "swamp"]);
    expect(typeMultiplier("aquatic", "volcanic")).toBe(2);
    expect(typeMultiplier("volcanic", "swamp")).toBe(2);
    expect(typeMultiplier("swamp", "aquatic")).toBe(2);
  });
});

describe("moves", () => {
  it("have unique ids, and unique names in every language", () => {
    expect(unique(MOVES.map((m) => m.id))).toBe(true);
    for (const language of LANGUAGES) {
      expect(unique(MOVES.map((m) => m.name[language]))).toBe(true);
    }
  });

  it.each(MOVES)("$id has valid accuracy, power and cost", (move) => {
    expect(move.accuracy).toBeGreaterThanOrEqual(1);
    expect(move.accuracy).toBeLessThanOrEqual(100);
    expect(move.power).toBeGreaterThanOrEqual(0);
    expect(move.staminaCost).toBeGreaterThanOrEqual(0);
  });

  it("gives every move with an effect to exactly one species, as its own", () => {
    for (const move of MOVES) {
      if (!("effect" in move)) continue;
      const learners = SPECIES.filter((species) =>
        species.learnset.some((entry) => entry.moveId === move.id),
      );
      expect(learners.map((species) => species.id)).toHaveLength(1);
    }
  });

  it("keeps move effects within sensible bounds and names short enough for the menus", () => {
    for (const move of MOVES) {
      for (const language of LANGUAGES) expect(move.name[language].length).toBeLessThanOrEqual(20);
      if (!("effect" in move)) continue;
      const { effect } = move;
      if (effect.kind === "recoil" || effect.kind === "drain") {
        expect(effect.share).toBeGreaterThan(0);
        expect(effect.share).toBeLessThanOrEqual(0.5);
      }
      if (effect.kind === "keen") {
        expect(effect.criticalChance).toBeGreaterThan(0);
        expect(effect.criticalChance).toBeLessThanOrEqual(0.5);
      }
      if (effect.kind === "wind") expect(effect.stamina).toBeGreaterThan(0);
      if (effect.kind === "lastStand") expect(effect.maxBonus).toBeGreaterThan(0);
    }
  });

  it("has a free fallback move for exhausted creatures", () => {
    expect(MOVES.find((m) => m.id === EXHAUSTED_MOVE_ID)?.staminaCost).toBe(0);
  });
});

describe("items", () => {
  it("have unique ids and non-negative prices", () => {
    expect(unique(ITEMS.map((i) => i.id))).toBe(true);
    for (const item of ITEMS) expect(item.price).toBeGreaterThanOrEqual(0);
  });
});

describe("gather nodes", () => {
  const items = new Set<string>(ITEMS.map((item) => item.id));

  it("have unique ids", () => {
    expect(unique(GATHER_NODES.map((node) => node.id))).toBe(true);
  });

  it.each(GATHER_NODES)("$id yields known items in sane amounts", (node) => {
    expect(node.level).toBeGreaterThanOrEqual(MIN_PROFESSION_LEVEL);
    expect(node.level).toBeLessThanOrEqual(MAX_PROFESSION_LEVEL);
    expect(node.xp).toBeGreaterThan(0);
    expect(node.regrowMs).toBeGreaterThan(0);
    expect(items.has(node.yield.itemId)).toBe(true);
    expect(node.yield.min).toBeGreaterThanOrEqual(1);
    expect(node.yield.max).toBeGreaterThanOrEqual(node.yield.min);
    if (node.bonus !== null) {
      expect(items.has(node.bonus.itemId)).toBe(true);
      expect(node.bonus.chance).toBeGreaterThan(0);
      expect(node.bonus.chance).toBeLessThan(1);
    }
    for (const language of LANGUAGES) expect(node.name[language].trim()).not.toBe("");
  });
});

describe("recipes", () => {
  const items = new Set<string>(ITEMS.map((item) => item.id));

  it("have unique ids and are listed by profession, then level", () => {
    expect(unique(RECIPES.map((recipe) => recipe.id))).toBe(true);
    RECIPES.forEach((recipe, i) => {
      const next = RECIPES[i + 1];
      if (next === undefined || next.profession !== recipe.profession) return;
      expect(next.level, next.id).toBeGreaterThanOrEqual(recipe.level);
    });
    const professions = RECIPES.map((recipe) => recipe.profession);
    const groups = professions.filter((profession, i) => profession !== professions[i - 1]);
    expect(unique(groups)).toBe(true);
  });

  it.each(RECIPES)("$id turns gatherable materials into a usable item", (recipe) => {
    expect(recipe.level).toBeGreaterThanOrEqual(MIN_PROFESSION_LEVEL);
    expect(recipe.level).toBeLessThanOrEqual(MAX_PROFESSION_LEVEL);
    expect(recipe.xp).toBeGreaterThan(0);
    expect(items.has(recipe.output.itemId)).toBe(true);
    expect(recipe.output.count).toBeGreaterThan(0);
    const output = ITEMS.find((item) => item.id === recipe.output.itemId);
    expect(output?.effect.kind).not.toBe("material");
    const ingredients = Object.entries(recipe.ingredients);
    expect(ingredients.length).toBeGreaterThan(0);
    for (const [itemId, count] of ingredients) {
      expect(Number.isInteger(count) && count > 0, itemId).toBe(true);
      const source = GATHER_NODES.find(
        (node) =>
          node.yield.itemId === itemId &&
          (node.profession !== recipe.profession || node.level <= recipe.level),
      );
      expect(source, `${recipe.id}: ${itemId}`).toBeDefined();
    }
  });

  it("use every material, and every material can be gathered", () => {
    const materials = ITEMS.filter((item) => item.effect.kind === "material").map((i) => i.id);
    const used = new Set(RECIPES.flatMap((recipe) => Object.keys(recipe.ingredients)));
    const gathered = new Set<string>(GATHER_NODES.map((node) => node.yield.itemId));
    for (const material of materials) {
      expect(used.has(material), material).toBe(true);
      expect(gathered.has(material), material).toBe(true);
    }
  });
});

describe("fossils", () => {
  it("can be read by the stone-reader, in every language, for every creature a dig turns up", () => {
    for (const node of GATHER_NODES) {
      for (const { speciesId } of node.finds) {
        const reading = findFossilReading(speciesId);
        expect(reading, `${node.id}: ${speciesId}`).toBeDefined();
        const name = findSpecies(speciesId)?.name;
        expect(name, speciesId).toBeDefined();
        for (const language of LANGUAGES) {
          expect(reading?.[language], `${speciesId} (${language})`).toContain(name);
        }
      }
    }
  });

  it("are only dug up by digging", () => {
    for (const node of GATHER_NODES) {
      expect(node.finds.length > 0, node.id).toBe(node.profession === "digging");
    }
  });
});

describe("encounter tables", () => {
  it.each(Object.entries(ENCOUNTER_TABLES))("%s has valid slots", (_, table) => {
    expect(table.rate).toBeGreaterThan(0);
    expect(table.rate).toBeLessThanOrEqual(1);
    for (const slot of allSlots(table)) {
      expect(slot.minLevel).toBeGreaterThanOrEqual(1);
      expect(slot.maxLevel).toBeGreaterThanOrEqual(slot.minLevel);
      expect(slot.weight).toBeGreaterThan(0);
    }
  });
});

describe("world", () => {
  it("starts the journey, and sends a beaten player home, on the Jurassic continent", () => {
    expect(continentOf(WORLD, NEW_GAME.startLocation.mapId)?.periods).toEqual(["jurassic"]);
    expect(continentOf(WORLD, NEW_GAME.home.mapId)?.periods).toEqual(["jurassic"]);
  });
});

describe("quests", () => {
  it("have unique ids and only require quests listed before them", () => {
    expect(unique(QUESTS.map((quest) => quest.id))).toBe(true);
    QUESTS.forEach((quest, index) => {
      const earlier = QUESTS.slice(0, index).map((other) => other.id);
      for (const required of quest.requires) expect(earlier, quest.id).toContain(required);
    });
  });

  it("only ask for creatures that live where the objective is set", () => {
    for (const quest of QUESTS) {
      for (const objective of quest.objectives) {
        expect(objective.count, quest.id).toBeGreaterThan(0);
        if (objective.kind !== "defeat" && objective.kind !== "catch") continue;
        if (objective.mapId === null) continue;
        const table = Object.hasOwn(ENCOUNTER_TABLES, objective.mapId)
          ? ENCOUNTER_TABLES[objective.mapId as keyof typeof ENCOUNTER_TABLES]
          : undefined;
        expect(table, `${quest.id}: ${objective.mapId}`).toBeDefined();
        if (objective.speciesId === null) continue;
        const species = table === undefined ? [] : allSlots(table).map((slot) => slot.speciesId);
        expect(species, quest.id).toContain(objective.speciesId);
      }
    }
  });

  it("only ask to gather what a spot yields and to craft what a recipe makes", () => {
    const gatherable = GATHER_NODES.flatMap((node) => [
      node.yield.itemId,
      ...(node.bonus === null ? [] : [node.bonus.itemId]),
    ]);
    const craftable = RECIPES.map((recipe) => recipe.output.itemId);
    for (const quest of QUESTS) {
      for (const objective of quest.objectives) {
        if (objective.kind === "gather") expect(gatherable, quest.id).toContain(objective.itemId);
        if (objective.kind === "craft") expect(craftable, quest.id).toContain(objective.itemId);
      }
    }
  });

  it("only ask to dig up creatures a dig site turns up", () => {
    const dug = new Set<string>(GATHER_NODES.flatMap((node) => node.finds.map((f) => f.speciesId)));
    for (const quest of QUESTS) {
      for (const objective of quest.objectives) {
        if (objective.kind !== "dig" || objective.speciesId === null) continue;
        expect(dug.has(objective.speciesId), quest.id).toBe(true);
      }
    }
  });

  it("only ask to show creatures that live somewhere", () => {
    const living = new Set<string>(
      Object.values(ENCOUNTER_TABLES).flatMap((table) =>
        allSlots(table).map((slot) => slot.speciesId),
      ),
    );
    for (const quest of QUESTS) {
      for (const objective of quest.objectives) {
        if (objective.kind === "show") expect(living.has(objective.speciesId), quest.id).toBe(true);
      }
    }
  });

  it("only ask for a team that fits in the party", () => {
    for (const quest of QUESTS) {
      for (const objective of quest.objectives) {
        if (objective.kind !== "team") continue;
        expect(objective.count, quest.id).toBeGreaterThanOrEqual(1);
        expect(objective.count, quest.id).toBeLessThanOrEqual(MAX_PARTY_SIZE);
      }
    }
  });

  it("never ask for more skill than the masters before them can teach", () => {
    const byId = new Map(QUESTS.map((quest) => [quest.id, quest]));
    const widest = (a: ProfessionCaps, b: ProfessionCaps): ProfessionCaps => ({
      herbalism: Math.max(a.herbalism, b.herbalism),
      mining: Math.max(a.mining, b.mining),
      digging: Math.max(a.digging, b.digging),
    });
    const capsBefore = (questId: string): ProfessionCaps =>
      (byId.get(questId)?.requires ?? []).map(capsAfter).reduce(widest, SELF_TAUGHT_CAPS);
    const capsAfter = (questId: string): ProfessionCaps => {
      const mastery = byId.get(questId)?.reward.mastery;
      const before = capsBefore(questId);
      return mastery === undefined ? before : teachProfession(before, mastery);
    };
    const sold = new Set(SHOPS.flatMap((shop) => shop.stock.map((shelf) => shelf.itemId)));
    const before = (questId: string): ReadonlySet<string> => {
      const found = new Set<string>();
      const visit = (id: string): void => {
        for (const required of byId.get(id)?.requires ?? []) {
          if (!found.has(required)) {
            found.add(required);
            visit(required);
          }
        }
      };
      visit(questId);
      return found;
    };
    const givenBefore = (questId: string, itemId: string): number =>
      [...before(questId)]
        .flatMap((id) => Object.entries(byId.get(id)?.reward.items ?? {}))
        .reduce((sum, [given, count]) => sum + (given === itemId ? (count ?? 0) : 0), 0);
    for (const quest of QUESTS) {
      const caps = capsBefore(quest.id);
      for (const objective of quest.objectives) {
        if (objective.kind === "dig") {
          const sites = GATHER_NODES.filter((node) =>
            node.finds.some(
              (find) => objective.speciesId === null || find.speciesId === objective.speciesId,
            ),
          );
          const reachable = sites.some((site) => site.level <= caps.digging);
          expect(reachable, `${quest.id} → ${objective.speciesId ?? "any find"}`).toBe(true);
          continue;
        }
        if (
          objective.kind !== "gather" &&
          objective.kind !== "craft" &&
          objective.kind !== "deliver"
        ) {
          continue;
        }
        if (
          objective.kind === "deliver" &&
          (sold.has(objective.itemId) || givenBefore(quest.id, objective.itemId) >= objective.count)
        ) {
          continue;
        }
        const needs = [
          ...(objective.kind === "craft"
            ? []
            : GATHER_NODES.filter((node) => node.yield.itemId === objective.itemId)),
          ...(objective.kind === "gather"
            ? []
            : RECIPES.filter((recipe) => recipe.output.itemId === objective.itemId)),
        ];
        const reachable = needs.some((need) => need.level <= caps[need.profession]);
        expect(reachable, `${quest.id} → ${objective.itemId}`).toBe(true);
      }
    }
  });

  it("give rewards and texts worth having", () => {
    for (const quest of QUESTS) {
      const { xp, money, items } = quest.reward;
      expect(xp + money + Object.keys(items).length, quest.id).toBeGreaterThan(0);
      for (const language of LANGUAGES) {
        const text = quest.text[language];
        expect(text.offer.length, quest.id).toBeGreaterThan(0);
        expect(text.complete.length, quest.id).toBeGreaterThan(0);
      }
    }
  });

  it("only have a tamed ending when they ask for a set battle", () => {
    for (const quest of QUESTS) {
      const asksForSetBattle = quest.objectives.some((objective) => objective.kind === "setBattle");
      for (const language of LANGUAGES) {
        const tamed = quest.text[language].completeIfTamed;
        if (tamed !== undefined) expect(asksForSetBattle, quest.id).toBe(true);
        if (asksForSetBattle) expect(tamed?.length ?? 0, quest.id).toBeGreaterThan(0);
      }
    }
  });

  it("are all offered by someone, and every character has a name", () => {
    expect(unique(CHARACTERS.map((character) => character.id))).toBe(true);
    const ids = CHARACTERS.map((character) => character.id);
    for (const quest of QUESTS) {
      expect(ids).toContain(quest.giverId);
      expect(ids).toContain(quest.turnInId);
    }
  });
});

describe("tunes", () => {
  it("have unique ids, a playable shape and text in every language", () => {
    expect(unique(TUNES.map((tune) => tune.id))).toBe(true);
    for (const tune of TUNES) {
      expect(tune.tempo, tune.id).toBeGreaterThanOrEqual(40);
      expect(tune.tempo, tune.id).toBeLessThanOrEqual(160);
      expect(tune.phrases.length, tune.id).toBeGreaterThan(0);
      for (const phrase of tune.phrases) {
        expect(phrase.length, tune.id).toBeGreaterThan(0);
        for (const note of phrase) {
          expect(Number.isInteger(note.pitch), tune.id).toBe(true);
          expect(note.pitch, tune.id).toBeGreaterThanOrEqual(48);
          expect(note.pitch, tune.id).toBeLessThanOrEqual(84);
          expect(note.beats, tune.id).toBeGreaterThan(0);
        }
      }
      for (const language of LANGUAGES) {
        const text = tune.text[language];
        expect(text.name.trim(), tune.id).not.toBe("");
        expect(text.begin.trim(), tune.id).not.toBe("");
        expect(text.answered.length, tune.id).toBeGreaterThan(0);
        expect(text.unanswered.length, tune.id).toBeGreaterThan(0);
      }
    }
  });

  it("are each played by an instrument, and every instrument plays a known tune", () => {
    const played = ITEMS.flatMap((item) =>
      item.effect.kind === "instrument" ? [item.effect.tuneId] : [],
    );
    for (const tuneId of played) expect(findTune(tuneId), tuneId).toBeDefined();
    for (const tune of TUNES) expect(played, tune.id).toContain(tune.id);
  });

  it("are asked for by quests only where they are answered, once an instrument is in the bag", () => {
    const byId = new Map(QUESTS.map((quest) => [quest.id, quest]));
    const givenBy = (questId: string, seen = new Set<string>()): readonly string[] =>
      (byId.get(questId)?.requires ?? []).flatMap((required) => {
        if (seen.has(required)) return [];
        seen.add(required);
        return [...Object.keys(byId.get(required)?.reward.items ?? {}), ...givenBy(required, seen)];
      });
    for (const quest of QUESTS) {
      for (const objective of quest.objectives) {
        if (objective.kind !== "perform") continue;
        const tune = findTune(objective.tuneId);
        expect(tune?.home, quest.id).toEqual({ mapId: objective.mapId, area: objective.area });
        const instruments = ITEMS.filter(
          (item) => item.effect.kind === "instrument" && item.effect.tuneId === objective.tuneId,
        ).map((item) => item.id);
        expect(
          givenBy(quest.id).some((itemId) => instruments.some((id) => id === itemId)),
          quest.id,
        ).toBe(true);
      }
    }
  });
});

describe("shops", () => {
  it("sell only priced goods a traveller uses, never a profession's materials", () => {
    expect(new Set(SHOPS.map((shop) => shop.keeperId)).size).toBe(SHOPS.length);
    for (const shop of SHOPS) {
      const itemIds = shop.stock.map((shelf) => shelf.itemId);
      expect(new Set(itemIds).size, shop.keeperId).toBe(itemIds.length);
      for (const { itemId, afterQuest } of shop.stock) {
        if (afterQuest !== null) expect(QUESTS.map((quest) => quest.id)).toContain(afterQuest);
        const item = ITEMS.find((candidate) => candidate.id === itemId);
        expect(item?.price, itemId).toBeGreaterThan(0);
        expect(item?.effect.kind, itemId).not.toBe("material");
      }
    }
  });
});

describe("set battles", () => {
  it("have unique ids, and each waits for a quest that asks for it", () => {
    expect(unique(SET_BATTLES.map((setBattle) => setBattle.id))).toBe(true);
    for (const setBattle of SET_BATTLES) {
      const quest = QUESTS.find((candidate) => candidate.id === setBattle.questId);
      const asked = quest?.objectives.some(
        (objective) => objective.kind === "setBattle" && objective.setBattleId === setBattle.id,
      );
      expect(asked, setBattle.id).toBe(true);
    }
  });

  it("are tougher than the quest that leads to them, within the level cap", () => {
    for (const setBattle of SET_BATTLES) {
      const quest = QUESTS.find((candidate) => candidate.id === setBattle.questId);
      expect(setBattle.level, setBattle.id).toBeGreaterThanOrEqual(quest?.level ?? MAX_LEVEL);
      expect(setBattle.level, setBattle.id).toBeLessThanOrEqual(MAX_LEVEL);
    }
  });

  it("say something before the battle in every language", () => {
    for (const setBattle of SET_BATTLES) {
      for (const language of LANGUAGES) {
        expect(setBattle.text[language].challenge.length, setBattle.id).toBeGreaterThan(0);
      }
    }
  });
});
