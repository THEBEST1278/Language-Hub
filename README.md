# Learn by Ear: the language hub

The home page for the free, audio-first language courses at **thebest1278.github.io/Language-Hub/**. Pick a language
and you go to its course; each course is its own repository and its own site.

- `languages.js`: the list of courses. To add one, add a line (code, names, hello, colour, repository)
  and put its 192×192 icon in `icons/<code>.png`. A course for speakers of another language can set
  `nativeLang` (the language of its second line) and `title` (its name on the short-address pages).
- Short addresses: `thebest1278.github.io/Language-Hub/russian` (or `/ru`, `/chinese`, `/brazilian`…) goes to that
  course. Each is a small redirect page in its own folder, made from `languages.js` by
  `node make_shortcuts.js` (run it after adding a course); `shortcuts.txt` lists them. `404.html` catches
  the rest, such as `/russian/dana` for Dana's personal link.
- The page remembers the last language picked on a device and offers it at the top.

## Anki decks

Every course except Lithuanian is also an Anki deck, built by a workflow in the course's own repository and published on its GitHub release `anki`. The hub lists them under **Anki decks**, from the `anki` field in `languages.js`.

## Publishing

The hub is published with GitHub Pages (Settings › Pages › Deploy from a branch › `main` / root) at
**thebest1278.github.io/Language-Hub/**. Short addresses hang off it: `/Language-Hub/russian`,
`/Language-Hub/russian/dana`. If the repository is ever renamed to `THEBEST1278.github.io`, the same
files work at the root (`thebest1278.github.io/russian`).

Course content: CC BY-SA 4.0, built on [Learn Thai by Ear](https://github.com/NewhopeLaw/learn-thai) by NewhopeLaw.
