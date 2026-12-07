<p align="center"><img src="icon.png" width="96" height="96" alt=""></p>

# Bangs

Search a site straight from the address bar of [Nyzuri Browser](https://github.com/uqlock/browser).
Type a bang and your search, and the site's own search opens: no search engine in between.

| You type | You get |
|---|---|
| `!w berlin` | Wikipedia's article search for "berlin" |
| `!gh tauri` | GitHub repositories matching "tauri" |
| `!yt` | YouTube's home page |
| `!maps madrid` | Google Maps |
| `!aur paru` | The Arch User Repository |

The keyword works too: `bang w berlin` is `!w berlin`. Typing `!` straight away needs a
browser with address-bar prefixes; older ones offer only the keyword.

More than 130 bangs are built in: search engines, Wikipedia in several languages,
dictionaries (RAE, WordReference, Merriam-Webster), maps and travel, video and music,
shops, package registries and documentation for developers, and Linux distributions.
See [`src/table.ts`](src/table.ts) for the full list. An unknown bang suggests the ones
that start the same way.

## Your own bangs

In Settings, Plugins, Bangs, add one per line: a trigger, a space, and an `https`
address with `{q}` (or `%s`) where the search goes.

```
docs https://docs.example.org/search?q={q}
```

A bang of your own replaces a built-in one with the same trigger. The same page sets
the Wikipedia language that `w` searches.

## Privacy

- The plugin asks for one permission, `omnibox.keyword`: it sees only what you type
  after `!` or its keyword, never anything else you type in the address bar, and
  nothing from private tabs.
- It has no network access. Nothing is sent anywhere until you choose a row, and then
  only the site you chose receives your search.

## Install

From the official marketplace: Settings, Plugins, Marketplaces, Official, Bangs.

## Development

Needs Node 22.18 or later and [devkit](https://github.com/uqlock/devkit).

```sh
npm ci
npm run check   # type-check
npm test        # unit tests
npm run build   # devkit build: the plugin in dist/
```

`src/engine.ts` turns what was typed into suggestion rows and is pure; `src/logic.ts`
connects it to the browser. The tests also run the engine without `URL` and
`TextDecoder`, which the plugin host does not have.

## License

Licensed under either of [Apache License, Version 2.0](LICENSE-APACHE) or
[MIT license](LICENSE-MIT) at your option.
