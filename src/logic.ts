// The plugin's logic: each address-bar input becomes the rows of `engine.suggest`.

import { getConfig, log, logic, onOmniboxInput, suggest } from "@uqlock/widgets";
import { parseCustom, suggest as bangRows, type Options } from "./engine.ts";

interface Config {
  wiki_language?: string;
  custom?: string[];
}

let options: Options = { custom: [], wikiLanguage: "en" };
let loaded: Promise<void> | undefined;

/** Reads the settings once; a refused custom bang is written to the plugin's log. */
function load(): Promise<void> {
  loaded ??= getConfig<Config>().then(
    (config) => {
      const { bangs, errors } = parseCustom(config.custom ?? []);
      for (const e of errors) log("warn", e);
      options = { custom: bangs, wikiLanguage: (config.wiki_language ?? "en").trim().toLowerCase() };
    },
    // Without its settings the plugin still answers, with the built-in bangs.
    (e: unknown) => log("error", `cannot read the settings: ${e instanceof Error ? e.message : String(e)}`),
  );
  return loaded;
}

onOmniboxInput(({ input, text }) => {
  answer(input, text).catch((e: unknown) => log("error", `cannot answer: ${e instanceof Error ? e.message : String(e)}`));
});

async function answer(input: number, text: string): Promise<void> {
  await load();
  // Prefix mode delivers the text after the `!`, keyword mode the text after `bang`:
  // `!w berlin` and `bang w berlin` both arrive as `w berlin`.
  const typed = text.trimStart().startsWith("!") ? text : `!${text.trimStart()}`;
  const rows = bangRows(typed, options).map((r) => ({ title: r.title, detail: r.detail, url: r.url, score: r.score }));
  await suggest(input, rows);
}

export const { start, handle } = logic([]);
