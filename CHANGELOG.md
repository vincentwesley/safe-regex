# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Fixed
- Playground: the Light / dark button keeps its visible text as its name for screen readers and voice control; whether the light theme is on is read out as pressed or not pressed.

### Added
- Playground: a plain-English "What this pattern means" breakdown built from the library parser, a one-line description for every example, sample texts and sample pattern lists (plus downloadable files in `samples/`), opening a local text file (200 KB max, never uploaded), and a "Show me in 30 seconds" guided demo. Error messages now use plain sentences, with the library wording under "Technical detail". The checker skips blank lines and `#` notes.

### Changed
- Playground redesigned for people with no coding background: plain-language intro, 3-step guide and glossary, a verdict card that explains each result in everyday words (risky, can be slow, safe, couldn't check, can't run), friendly flag checkboxes, clearer tabs (Find matches, Speed race, Check my patterns, How it works) reachable by URL hash, a plain summary after each race. Adopted the house design kit (dark by default, theme toggle, self-hosted fonts, credits card). Fixed the duplicated "Exponential Exponential" status text and the footer logo/credits row that re-wrapped when the logo was resized (the logo slot now reserves the long form's width). Added `NOTICE.md` entries and `THIRD_PARTY_NOTICES.md`.
- Removed the `prepare` script, so installing or cloning the repository no longer runs a build automatically. Install from npm (`npm install @vincentwesley/safe-regex`); `npm publish` now builds and tests first via `prepublishOnly`.
- Package author credit is now "Vin, Vin's Atelier".

## [1.0.0] - 2026-11-15

### Added
- `SafeRegExp`: a from-scratch regular-expression engine (parser → compiler → Pike VM) that matches in time linear in the input, with the same API as `RegExp`: constructor, `exec`, `test`, `lastIndex`, flag getters, `source`, `flags`, `toString`, and `Symbol.match` / `matchAll` / `replace` / `search` / `split`, so `String.prototype` methods accept it.
- JavaScript semantics: leftmost-first priority, capture reset per iteration, the empty-iteration check, Annex B syntax for non-`u` patterns, `u`-mode code points and surrogate pairs, both case-insensitive canonicalisations (`toUpperCase` without `u`, Unicode 17.0 simple case folding with `u`), named groups, `d` indices, flags `d g i m s u y`.
- Clear errors: `SafeRegexSyntaxError` for invalid patterns, `SafeRegexUnsupportedError` (with a `feature` code and reason) for backreferences, lookaround, `\p{…}`, the `v` flag, legacy octal escapes and non-ASCII group names, `SafeRegexLimitError` for oversized programs; `checkSupport()` to test without throwing.
- `analyze()`: a ReDoS checker that predicts exponential or polynomial backtracking in the built-in engine, explains the cause, points at the responsible quantifier and produces a validated attack string.
- Differential fuzzer against V8 (`scripts/fuzz.mjs`), ReDoS benchmark on 20 patterns from advisories and outages (`bench/`), benign-input throughput benchmark.
- Static playground (`npm run build`, then serve `dist/playground/`): match view, automaton drawing, live race against the built-in engine, multi-pattern ReDoS checker.
