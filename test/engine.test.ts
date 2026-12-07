import assert from "node:assert/strict";
import { test } from "node:test";
import { parse, parseCustom, suggest, target, MAX_ROWS } from "../src/engine.ts";
import { BANGS } from "../src/table.ts";

const plain = { custom: [], wikiLanguage: "en" };

test("every built-in bang is https, takes a query and has a unique valid trigger", () => {
  const triggers = new Set<string>();
  for (const bang of BANGS) {
    assert.ok(bang.url.startsWith("https://"), bang.url);
    assert.ok(bang.home.startsWith("https://"), bang.home);
    assert.ok(bang.url.includes("{q}"), bang.url);
    new URL(bang.url.replaceAll("{q}", "x"));
    for (const t of bang.triggers) {
      assert.match(t, /^[a-z0-9][a-z0-9._-]{0,31}$/);
      assert.ok(!triggers.has(t), `trigger ${t} is used twice`);
      triggers.add(t);
    }
  }
});

test("a bang first or last names the same search", () => {
  assert.deepEqual(parse("!w berlin wall"), { trigger: "w", query: "berlin wall" });
  assert.deepEqual(parse("berlin wall !W"), { trigger: "w", query: "berlin wall" });
  assert.deepEqual(parse("  !gh  "), { trigger: "gh", query: "" });
});

test("text without a bang, or with only an exclamation mark, is no bang", () => {
  for (const text of ["berlin", "!", "! berlin", "hello! world", "!!w x", "!<script> x", "a !b!c"]) {
    assert.equal(parse(text), null, text);
  }
});

test("the named bang comes first and opens the site's search with the query encoded", () => {
  const rows = suggest("!w C++ & you?", plain);
  assert.equal(rows[0].url, "https://en.wikipedia.org/w/index.php?search=C%2B%2B%20%26%20you%3F");
  assert.equal(rows[0].title, "Wikipedia: C++ & you?");
  assert.equal(rows[0].score, 100);
  // Bangs that start the same way follow, ranked lower, with the same query.
  assert.ok(rows.slice(1).every((r) => r.score < 100 && r.title.endsWith(": C++ & you?")));
  assert.ok(rows.length <= MAX_ROWS);
});

test("a bang without a query opens the site's home page", () => {
  assert.equal(suggest("!yt", plain)[0].url, "https://www.youtube.com/");
});

test("an unknown bang offers the bangs it starts, and nothing when none does", () => {
  const rows = suggest("!wi rust", plain);
  assert.ok(rows.length > 0 && rows.every((r) => r.score < 100));
  assert.deepEqual(suggest("!zzzz rust", plain), []);
});

test("one site appears once even when several of its triggers match", () => {
  const rows = suggest("!g x", plain);
  const urls = rows.map((r) => r.url);
  assert.equal(new Set(urls).size, urls.length);
});

test("the Wikipedia language setting changes w but not wes, and a bad code falls back to English", () => {
  const es = { custom: [], wikiLanguage: "es" };
  assert.equal(suggest("!w gato", es)[0].url, "https://es.wikipedia.org/w/index.php?search=gato");
  assert.equal(target(BANGS.find((b) => b.triggers[0] === "wfr")!, "chat", "es"), "https://fr.wikipedia.org/w/index.php?search=chat");
  assert.equal(suggest("!w x", { custom: [], wikiLanguage: "evil.com/" })[0].url, "https://en.wikipedia.org/w/index.php?search=x");
});

test("custom bangs win over built-in ones and refuse anything but https with a query slot", () => {
  const { bangs, errors } = parseCustom([
    "!w https://wiki.example.org/search?q={q}",
    "pkg https://pkgs.example.org/?s=%s",
    "",
    "bad http://plain.example.org/?q={q}",
    "noslot https://example.org/",
    "js javascript:alert(1)//{q}",
    "two https://a.example.org/{q} extra",
    "!<b> https://example.org/{q}",
  ]);
  assert.equal(bangs.length, 2);
  assert.equal(errors.length, 5);
  const custom = { custom: bangs, wikiLanguage: "en" };
  assert.equal(suggest("!w cat", custom)[0].url, "https://wiki.example.org/search?q=cat");
  assert.equal(suggest("!pkg a b", custom)[0].url, "https://pkgs.example.org/?s=a%20b");
});
