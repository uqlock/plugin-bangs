// The built-in bangs. Each opens a site's own search, straight from the address bar,
// without asking a search engine first. `{q}` is replaced by the URL-encoded query;
// `home` is opened when the bang is typed without a query.
//
// Triggers are lowercase; the first one is the one shown. Only `https` addresses.

export interface Bang {
  /** Triggers, without the `!`; the first is the canonical one. */
  triggers: readonly string[];
  /** The site's name, as shown in the suggestion. */
  name: string;
  /** Search address with `{q}` where the query goes. */
  url: string;
  /** Opened when the bang has no query. */
  home: string;
}

const b = (triggers: string, name: string, url: string, home: string): Bang => ({
  triggers: triggers.split(" "),
  name,
  url,
  home,
});

export const BANGS: readonly Bang[] = [
  // Search engines
  b("g google", "Google", "https://www.google.com/search?q={q}", "https://www.google.com/"),
  b("ddg d duckduckgo", "DuckDuckGo", "https://duckduckgo.com/?q={q}", "https://duckduckgo.com/"),
  b("b bing", "Bing", "https://www.bing.com/search?q={q}", "https://www.bing.com/"),
  b("sp startpage", "Startpage", "https://www.startpage.com/do/search?q={q}", "https://www.startpage.com/"),
  b("brave bs", "Brave Search", "https://search.brave.com/search?q={q}", "https://search.brave.com/"),
  b("qw qwant", "Qwant", "https://www.qwant.com/?q={q}", "https://www.qwant.com/"),
  b("eco ecosia", "Ecosia", "https://www.ecosia.org/search?q={q}", "https://www.ecosia.org/"),
  b("mj mojeek", "Mojeek", "https://www.mojeek.com/search?q={q}", "https://www.mojeek.com/"),
  b("k kagi", "Kagi", "https://kagi.com/search?q={q}", "https://kagi.com/"),
  b("y yahoo", "Yahoo", "https://search.yahoo.com/search?p={q}", "https://search.yahoo.com/"),
  b("yd yandex", "Yandex", "https://yandex.com/search/?text={q}", "https://yandex.com/"),
  b("gi img images", "Google Images", "https://www.google.com/search?tbm=isch&q={q}", "https://images.google.com/"),
  b("gn news", "Google News", "https://news.google.com/search?q={q}", "https://news.google.com/"),
  b("scholar gs", "Google Scholar", "https://scholar.google.com/scholar?q={q}", "https://scholar.google.com/"),
  b("wa wolfram", "Wolfram|Alpha", "https://www.wolframalpha.com/input?i={q}", "https://www.wolframalpha.com/"),
  b("pplx perplexity", "Perplexity", "https://www.perplexity.ai/search?q={q}", "https://www.perplexity.ai/"),
  b("claude", "Claude", "https://claude.ai/new?q={q}", "https://claude.ai/"),
  b("chatgpt gpt", "ChatGPT", "https://chatgpt.com/?q={q}", "https://chatgpt.com/"),

  // Knowledge and reference
  b("w wiki wikipedia", "Wikipedia", "https://en.wikipedia.org/w/index.php?search={q}", "https://en.wikipedia.org/"),
  b("wes wikies", "Wikipedia (español)", "https://es.wikipedia.org/w/index.php?search={q}", "https://es.wikipedia.org/"),
  b("wfr", "Wikipedia (français)", "https://fr.wikipedia.org/w/index.php?search={q}", "https://fr.wikipedia.org/"),
  b("wde", "Wikipedia (Deutsch)", "https://de.wikipedia.org/w/index.php?search={q}", "https://de.wikipedia.org/"),
  b("wit", "Wikipedia (italiano)", "https://it.wikipedia.org/w/index.php?search={q}", "https://it.wikipedia.org/"),
  b("wpt", "Wikipedia (português)", "https://pt.wikipedia.org/w/index.php?search={q}", "https://pt.wikipedia.org/"),
  b("wca", "Viquipèdia (català)", "https://ca.wikipedia.org/w/index.php?search={q}", "https://ca.wikipedia.org/"),
  b("wikt wiktionary", "Wiktionary", "https://en.wiktionary.org/w/index.php?search={q}", "https://en.wiktionary.org/"),
  b("wd wikidata", "Wikidata", "https://www.wikidata.org/w/index.php?search={q}", "https://www.wikidata.org/"),
  b("wq wikiquote", "Wikiquote", "https://en.wikiquote.org/w/index.php?search={q}", "https://en.wikiquote.org/"),
  b("rae dle", "Diccionario de la RAE", "https://dle.rae.es/{q}", "https://dle.rae.es/"),
  b("wr wordreference", "WordReference", "https://www.wordreference.com/redirect/translation.aspx?w={q}&dict=enes", "https://www.wordreference.com/"),
  b("linguee", "Linguee", "https://www.linguee.com/english-spanish/search?query={q}", "https://www.linguee.com/"),
  b("dl deepl", "DeepL", "https://www.deepl.com/translator#auto/en/{q}", "https://www.deepl.com/translator"),
  b("gt translate", "Google Translate", "https://translate.google.com/?sl=auto&tl=en&text={q}", "https://translate.google.com/"),
  b("ud urban", "Urban Dictionary", "https://www.urbandictionary.com/define.php?term={q}", "https://www.urbandictionary.com/"),
  b("thesaurus th", "Thesaurus.com", "https://www.thesaurus.com/browse/{q}", "https://www.thesaurus.com/"),
  b("mw merriam", "Merriam-Webster", "https://www.merriam-webster.com/dictionary/{q}", "https://www.merriam-webster.com/"),
  b("ia archive", "Internet Archive", "https://archive.org/search?query={q}", "https://archive.org/"),
  b("wb wayback", "Wayback Machine", "https://web.archive.org/web/*/{q}", "https://web.archive.org/"),
  b("arxiv", "arXiv", "https://arxiv.org/search/?query={q}&searchtype=all", "https://arxiv.org/"),
  b("pubmed", "PubMed", "https://pubmed.ncbi.nlm.nih.gov/?term={q}", "https://pubmed.ncbi.nlm.nih.gov/"),
  b("gr goodreads", "Goodreads", "https://www.goodreads.com/search?q={q}", "https://www.goodreads.com/"),

  // Maps and travel
  b("m maps gm", "Google Maps", "https://www.google.com/maps/search/{q}", "https://www.google.com/maps"),
  b("osm openstreetmap", "OpenStreetMap", "https://www.openstreetmap.org/search?query={q}", "https://www.openstreetmap.org/"),
  b("am applemaps", "Apple Maps", "https://maps.apple.com/?q={q}", "https://maps.apple.com/"),
  b("bk booking", "Booking.com", "https://www.booking.com/searchresults.html?ss={q}", "https://www.booking.com/"),
  b("abnb airbnb", "Airbnb", "https://www.airbnb.com/s/{q}/homes", "https://www.airbnb.com/"),
  b("ta tripadvisor", "Tripadvisor", "https://www.tripadvisor.com/Search?q={q}", "https://www.tripadvisor.com/"),
  b("gf flights", "Google Flights", "https://www.google.com/travel/flights?q={q}", "https://www.google.com/travel/flights"),

  // Video, music and images
  b("yt youtube", "YouTube", "https://www.youtube.com/results?search_query={q}", "https://www.youtube.com/"),
  b("ytm", "YouTube Music", "https://music.youtube.com/search?q={q}", "https://music.youtube.com/"),
  b("tw twitch", "Twitch", "https://www.twitch.tv/search?term={q}", "https://www.twitch.tv/"),
  b("vimeo", "Vimeo", "https://vimeo.com/search?q={q}", "https://vimeo.com/"),
  b("spotify spot", "Spotify", "https://open.spotify.com/search/{q}", "https://open.spotify.com/"),
  b("sc soundcloud", "SoundCloud", "https://soundcloud.com/search?q={q}", "https://soundcloud.com/"),
  b("bc bandcamp", "Bandcamp", "https://bandcamp.com/search?q={q}", "https://bandcamp.com/"),
  b("genius lyrics", "Genius", "https://genius.com/search?q={q}", "https://genius.com/"),
  b("imdb", "IMDb", "https://www.imdb.com/find/?q={q}", "https://www.imdb.com/"),
  b("lb letterboxd", "Letterboxd", "https://letterboxd.com/search/{q}/", "https://letterboxd.com/"),
  b("jw justwatch", "JustWatch", "https://www.justwatch.com/es/buscar?q={q}", "https://www.justwatch.com/"),
  b("nf netflix", "Netflix", "https://www.netflix.com/search?q={q}", "https://www.netflix.com/"),
  b("us unsplash", "Unsplash", "https://unsplash.com/s/photos/{q}", "https://unsplash.com/"),
  b("pin pinterest", "Pinterest", "https://www.pinterest.com/search/pins/?q={q}", "https://www.pinterest.com/"),
  b("giphy gif", "GIPHY", "https://giphy.com/search/{q}", "https://giphy.com/"),

  // Social and news
  b("r reddit", "Reddit", "https://www.reddit.com/search/?q={q}", "https://www.reddit.com/"),
  b("x twitter", "X", "https://x.com/search?q={q}", "https://x.com/"),
  b("bsky bluesky", "Bluesky", "https://bsky.app/search?q={q}", "https://bsky.app/"),
  b("masto mastodon", "Mastodon", "https://mastodon.social/search?q={q}", "https://mastodon.social/"),
  b("li linkedin", "LinkedIn", "https://www.linkedin.com/search/results/all/?keywords={q}", "https://www.linkedin.com/"),
  b("hn hackernews", "Hacker News", "https://hn.algolia.com/?q={q}", "https://news.ycombinator.com/"),
  b("lobsters", "Lobsters", "https://lobste.rs/search?q={q}", "https://lobste.rs/"),
  b("tt tiktok", "TikTok", "https://www.tiktok.com/search?q={q}", "https://www.tiktok.com/"),
  b("ig instagram", "Instagram", "https://www.instagram.com/explore/search/keyword/?q={q}", "https://www.instagram.com/"),
  b("fb facebook", "Facebook", "https://www.facebook.com/search/top/?q={q}", "https://www.facebook.com/"),

  // Shopping
  b("a amazon", "Amazon", "https://www.amazon.com/s?k={q}", "https://www.amazon.com/"),
  b("aes amazones", "Amazon.es", "https://www.amazon.es/s?k={q}", "https://www.amazon.es/"),
  b("auk", "Amazon.co.uk", "https://www.amazon.co.uk/s?k={q}", "https://www.amazon.co.uk/"),
  b("ade", "Amazon.de", "https://www.amazon.de/s?k={q}", "https://www.amazon.de/"),
  b("e ebay", "eBay", "https://www.ebay.com/sch/i.html?_nkw={q}", "https://www.ebay.com/"),
  b("ali aliexpress", "AliExpress", "https://www.aliexpress.com/wholesale?SearchText={q}", "https://www.aliexpress.com/"),
  b("wallapop wp", "Wallapop", "https://es.wallapop.com/app/search?keywords={q}", "https://es.wallapop.com/"),
  b("etsy", "Etsy", "https://www.etsy.com/search?q={q}", "https://www.etsy.com/"),
  b("steam", "Steam", "https://store.steampowered.com/search/?term={q}", "https://store.steampowered.com/"),
  b("gog", "GOG", "https://www.gog.com/en/games?query={q}", "https://www.gog.com/"),
  b("pcpp pcpartpicker", "PCPartPicker", "https://pcpartpicker.com/search/?q={q}", "https://pcpartpicker.com/"),
  b("idealo", "idealo", "https://www.idealo.es/resultados.html?q={q}", "https://www.idealo.es/"),

  // Software development
  b("gh github", "GitHub", "https://github.com/search?q={q}&type=repositories", "https://github.com/"),
  b("ghc ghcode", "GitHub code", "https://github.com/search?q={q}&type=code", "https://github.com/search"),
  b("gl gitlab", "GitLab", "https://gitlab.com/search?search={q}", "https://gitlab.com/"),
  b("cb codeberg", "Codeberg", "https://codeberg.org/explore/repos?q={q}", "https://codeberg.org/"),
  b("so stackoverflow", "Stack Overflow", "https://stackoverflow.com/search?q={q}", "https://stackoverflow.com/"),
  b("se stackexchange", "Stack Exchange", "https://stackexchange.com/search?q={q}", "https://stackexchange.com/"),
  b("su superuser", "Super User", "https://superuser.com/search?q={q}", "https://superuser.com/"),
  b("au askubuntu", "Ask Ubuntu", "https://askubuntu.com/search?q={q}", "https://askubuntu.com/"),
  b("mdn", "MDN Web Docs", "https://developer.mozilla.org/en-US/search?q={q}", "https://developer.mozilla.org/"),
  b("caniuse ciu", "Can I use", "https://caniuse.com/?search={q}", "https://caniuse.com/"),
  b("npm", "npm", "https://www.npmjs.com/search?q={q}", "https://www.npmjs.com/"),
  b("crates crate", "crates.io", "https://crates.io/search?q={q}", "https://crates.io/"),
  b("docsrs drs", "Docs.rs", "https://docs.rs/releases/search?query={q}", "https://docs.rs/"),
  b("rust rs rustdoc", "Rust standard library", "https://doc.rust-lang.org/std/?search={q}", "https://doc.rust-lang.org/std/"),
  b("pypi pip", "PyPI", "https://pypi.org/search/?q={q}", "https://pypi.org/"),
  b("py python", "Python docs", "https://docs.python.org/3/search.html?q={q}", "https://docs.python.org/3/"),
  b("go golang", "Go packages", "https://pkg.go.dev/search?q={q}", "https://pkg.go.dev/"),
  b("mvn maven", "Maven Central", "https://central.sonatype.com/search?q={q}", "https://central.sonatype.com/"),
  b("nuget", "NuGet", "https://www.nuget.org/packages?q={q}", "https://www.nuget.org/"),
  b("packagist", "Packagist", "https://packagist.org/?query={q}", "https://packagist.org/"),
  b("rubygems gem", "RubyGems", "https://rubygems.org/search?query={q}", "https://rubygems.org/"),
  b("hackage", "Hackage", "https://hackage.haskell.org/packages/search?terms={q}", "https://hackage.haskell.org/"),
  b("cpp cppref", "cppreference", "https://en.cppreference.com/mwiki/index.php?search={q}", "https://en.cppreference.com/"),
  b("dh dockerhub docker", "Docker Hub", "https://hub.docker.com/search?q={q}", "https://hub.docker.com/"),
  b("hf huggingface", "Hugging Face", "https://huggingface.co/search/full-text?q={q}", "https://huggingface.co/"),
  b("devdocs dd", "DevDocs", "https://devdocs.io/#q={q}", "https://devdocs.io/"),
  b("regex101", "regex101", "https://regex101.com/?regex={q}", "https://regex101.com/"),
  b("cve", "CVE (NVD)", "https://nvd.nist.gov/vuln/search/results?query={q}", "https://nvd.nist.gov/"),

  // Linux and systems
  b("aur", "AUR", "https://aur.archlinux.org/packages?K={q}", "https://aur.archlinux.org/"),
  b("arch archpkg", "Arch packages", "https://archlinux.org/packages/?q={q}", "https://archlinux.org/packages/"),
  b("aw archwiki", "ArchWiki", "https://wiki.archlinux.org/index.php?search={q}", "https://wiki.archlinux.org/"),
  b("deb debian", "Debian packages", "https://packages.debian.org/search?keywords={q}", "https://packages.debian.org/"),
  b("ubuntu ubu", "Ubuntu packages", "https://packages.ubuntu.com/search?keywords={q}", "https://packages.ubuntu.com/"),
  b("fedora", "Fedora packages", "https://packages.fedoraproject.org/search?query={q}", "https://packages.fedoraproject.org/"),
  b("nix nixpkgs", "NixOS packages", "https://search.nixos.org/packages?query={q}", "https://search.nixos.org/"),
  b("flathub fh", "Flathub", "https://flathub.org/apps/search?q={q}", "https://flathub.org/"),
  b("man manpage", "man pages", "https://man.archlinux.org/search?q={q}", "https://man.archlinux.org/"),
  b("repology", "Repology", "https://repology.org/projects/?search={q}", "https://repology.org/"),
  b("pdb protondb", "ProtonDB", "https://www.protondb.com/search?q={q}", "https://www.protondb.com/"),
];
