import { DEFAULT_LANGUAGE, LANGUAGES } from "@/domain/shared/language";
import { FORMER_KEYS } from "../storage/renamedKeys";
import { LOCAL_SETTINGS_KEY } from "./localSettingsRepository";

/** Set on `<html>` before the first paint: pages show the copy written in this language. */
export const LANGUAGE_ATTRIBUTE = "data-language";

const keys = [LOCAL_SETTINGS_KEY, FORMER_KEYS[LOCAL_SETTINGS_KEY]].filter(
  (key): key is string => key !== undefined,
);

/**
 * Runs inline in `<head>`, before React, so a static page never flashes the wrong language: the
 * language saved in the game's settings, else the browser's first supported one, else the default.
 * Storage that cannot be read (private mode, a corrupt value) falls through to the browser's
 * languages on purpose; the game itself reports such errors when it loads its settings.
 */
export const LANGUAGE_BOOT_SCRIPT = `(function () {
  var supported = ${JSON.stringify(LANGUAGES)};
  var language = null;
  try {
    var keys = ${JSON.stringify(keys)};
    for (var i = 0; i < keys.length && language === null; i++) {
      var raw = window.localStorage.getItem(keys[i]);
      var saved = raw === null ? null : JSON.parse(raw);
      if (saved && supported.indexOf(saved.language) !== -1) language = saved.language;
    }
  } catch (error) {}
  var tags = navigator.languages || [navigator.language];
  for (var j = 0; j < tags.length && language === null; j++) {
    var primary = String(tags[j]).split("-")[0].toLowerCase();
    if (supported.indexOf(primary) !== -1) language = primary;
  }
  language = language || ${JSON.stringify(DEFAULT_LANGUAGE)};
  document.documentElement.lang = language;
  document.documentElement.setAttribute(${JSON.stringify(LANGUAGE_ATTRIBUTE)}, language);
})();`;
