import { afterAll, describe, expect, it } from "vitest";
import { GATHER_NODES } from "@/content/gatherNodes";
import type { FossilFind } from "@/domain/profession/gathering";
import { LANGUAGES } from "@/domain/shared/language";
import { currentLanguage, fossilReading, setLanguage } from "../../i18n/language";
import { wrapText } from "../../text/wrap";
import { MESSAGE_BOX_LINES, messageBoxChars } from "../../ui/messageBoxLayout";
import { MENU_LAYOUT } from "./menuLayout";

describe("stone readings", () => {
  const initial = currentLanguage();
  afterAll(() => setLanguage(initial));

  it.each(LANGUAGES)(
    "fit the fossil page's message box without turning a page, in %s",
    (language) => {
      setLanguage(language);
      const chars = messageBoxChars(MENU_LAYOUT.message.width);
      const finds = GATHER_NODES.flatMap((node): readonly FossilFind[] => node.finds);
      for (const { speciesId } of finds) {
        const lines = wrapText(fossilReading(speciesId), chars).length;
        expect(lines, speciesId).toBeLessThanOrEqual(MESSAGE_BOX_LINES);
      }
    },
  );
});
