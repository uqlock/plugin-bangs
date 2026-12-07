// What the address bar suggests for a bang: `!w berlin` (or `berlin !w`) opens the
// site's own search for "berlin". Pure: the plugin's logic feeds it the typed text and
// the user's settings, and sends the rows it returns.

import { BANGS, type Bang } from "./table.ts";

/** A suggestion row: what it says, where it goes, and how sure the match is (0-100). */
export interface Row {
  title: string;
  detail: string;
  url: string;
  score: number;
}

/** The user's settings that change the answer. */
export interface Options {
  /** Custom bangs, which win over built-in ones with the same trigger. */
  custom: readonly Bang[];
  /** Language code of Wikipedia, Wiktionary and Wikiquote for `!w`, `!wikt`, `!wq`. */
  wikiLanguage: string;
}

/** Rows the address bar shows at most. */
export const MAX_ROWS = 6;
/** Longest query passed on, in characters; longer input is not a bang search. */
const MAX_QUERY = 1000;
const TRIGGER = /^[a-z0-9][a-z0-9._-]{0,31}$/;
const LANGUAGE = /^[a-z]{2,3}(-[a-z]+)?$/;
/** An https address: a host of DNS labels, an optional port, then a path or query. No `URL` in the plugin host. */
const HTTPS = /^https:\/\/((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}|[a-z0-9-]+\.[a-z0-9-]+)(:\d{1,5})?([/?#][^\s]*)?$/i;

/** The host of `address`, an https address of the table or a checked custom one. */
const hostOf = (address: string) => HTTPS.exec(address)?.[1].toLowerCase() ?? address;

/** The bang and query in `text`, or null when it holds no bang. */
export function parse(text: string): { trigger: string; query: string } | null {
  const t = text.trim();
  if (t.length > MAX_QUERY) return null;
  if (t.startsWith("!")) {
    const space = t.search(/\s/);
    const trigger = (space < 0 ? t.slice(1) : t.slice(1, space)).toLowerCase();
    const query = space < 0 ? "" : t.slice(space).trim();
    return TRIGGER.test(trigger) ? { trigger, query } : null;
  }
  // DuckDuckGo's other spelling: the bang last, after the query.
  const last = t.match(/^(.*\S)\s+!([^\s!]+)$/);
  if (last) {
    const trigger = last[2].toLowerCase();
    return TRIGGER.test(trigger) ? { trigger, query: last[1] } : null;
  }
  return null;
}

/** The address `bang` opens for `query` (its home page when the query is empty). */
export function target(bang: Bang, query: string, wikiLanguage: string): string {
  const lang = LANGUAGE.test(wikiLanguage) ? wikiLanguage : "en";
  const local = (url: string) =>
    bang.triggers[0] === "w" || bang.triggers[0] === "wikt" || bang.triggers[0] === "wq"
      ? url.replace(/^https:\/\/en\./, `https://${lang}.`)
      : url;
  if (query === "") return local(bang.home);
  return local(bang.url).replaceAll("{q}", encodeURIComponent(query));
}

/** Every bang by trigger: the custom ones over the built-in ones. */
function catalog(custom: readonly Bang[]): Map<string, Bang> {
  const all = new Map<string, Bang>();
  for (const bang of [...BANGS, ...custom]) {
    for (const trigger of bang.triggers) all.set(trigger, bang);
  }
  return all;
}

/** The rows for `text`: the bang it names first, then bangs that start the same way. */
export function suggest(text: string, options: Options): Row[] {
  const parsed = parse(text);
  if (parsed === null) return [];
  const { trigger, query } = parsed;
  const all = catalog(options.custom);
  const row = (bang: Bang, used: string, score: number): Row => ({
    title: query === "" ? `${bang.name}` : `${bang.name}: ${query}`,
    detail: query === "" ? `!${used} · ${hostOf(bang.home)}` : `!${used} · search ${hostOf(bang.home)}`,
    url: target(bang, query, options.wikiLanguage),
    score,
  });
  const rows: Row[] = [];
  const seen = new Set<Bang>();
  const exact = all.get(trigger);
  if (exact) {
    rows.push(row(exact, trigger, 100));
    seen.add(exact);
  }
  const prefixed = [...all.entries()]
    .filter(([t, bang]) => t !== trigger && t.startsWith(trigger) && !seen.has(bang))
    .sort(([a], [b]) => a.length - b.length || a.localeCompare(b));
  for (const [t, bang] of prefixed) {
    if (rows.length >= MAX_ROWS) break;
    if (seen.has(bang)) continue;
    seen.add(bang);
    rows.push(row(bang, t, 60 - Math.min(t.length - trigger.length, 30)));
  }
  return rows;
}

/**
 * The custom bangs in the setting's lines, `trigger address` with `{q}` (or `%s`) where
 * the query goes, and why each refused line was refused.
 */
export function parseCustom(lines: readonly string[]): { bangs: Bang[]; errors: string[] } {
  const bangs: Bang[] = [];
  const errors: string[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (line === "") continue;
    const [first, address, ...rest] = line.split(/\s+/);
    const trigger = first.replace(/^!/, "").toLowerCase();
    if (!TRIGGER.test(trigger)) {
      errors.push(`"${first}" is not a bang: use letters, digits, ".", "_" or "-"`);
      continue;
    }
    if (address === undefined || rest.length > 0) {
      errors.push(`!${trigger}: write the trigger, a space and one address`);
      continue;
    }
    const template = address.replaceAll("%s", "{q}");
    if (!/^https:\/\//i.test(template)) {
      errors.push(`!${trigger}: only https addresses`);
      continue;
    }
    const match = HTTPS.exec(template.replaceAll("{q}", "query"));
    if (!match || /@/.test(match[1])) {
      errors.push(`!${trigger}: ${address} is not an address`);
      continue;
    }
    if (!template.includes("{q}")) {
      errors.push(`!${trigger}: put {q} where the search goes`);
      continue;
    }
    const host = match[1].toLowerCase();
    bangs.push({ triggers: [trigger], name: host, url: template, home: `https://${host}${match[2] ?? ""}/` });
  }
  return { bangs, errors };
}
