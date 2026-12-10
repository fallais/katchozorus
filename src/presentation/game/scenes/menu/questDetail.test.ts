import { afterAll, describe, expect, it } from "vitest";
import { QUESTS } from "@/content/quests";
import { LANGUAGES } from "@/domain/shared/language";
import { objectiveProgress } from "@/domain/quest/quest";
import { currentLanguage, setLanguage } from "../../i18n/language";
import { QUEST_DETAIL_CAPACITY, questDetailLines } from "./questDetail";

describe("quest detail", () => {
  const initial = currentLanguage();
  afterAll(() => setLanguage(initial));
  const nothing = { inventory: {}, teamSpecies: [] };

  it.each(LANGUAGES)("fits every quest in its window in %s, under way or ready", (language) => {
    setLanguage(language);
    for (const quest of QUESTS) {
      const progress = objectiveProgress({}, quest, nothing);
      for (const ready of [false, true]) {
        const lines = questDetailLines(quest, ready, progress);
        expect(lines.length, quest.id).toBeLessThanOrEqual(QUEST_DETAIL_CAPACITY.lines);
      }
    }
  });
});
