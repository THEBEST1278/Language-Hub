# Learn by Ear: the language hub

The home page for the free, audio-first language courses at **thebest1278.github.io**. Pick a language
and you go to its course; each course is its own repository and its own site.

- `languages.js`: the list of courses. To add one, add a line (code, names, hello, colour, repository)
  and put its 192×192 icon in `icons/<code>.png`.
- Short addresses: `thebest1278.github.io/russian` (or `/ru`, `/chinese`, `/brazilian`…) goes to that
  course. Each is a small redirect page in its own folder, made from `languages.js` by
  `node make_shortcuts.js` (run it after adding a course); `shortcuts.txt` lists them. `404.html` catches
  the rest, such as `/russian/dana` for Dana's personal link.
- The page remembers the last language picked on a device and offers it at the top.

## Publishing at thebest1278.github.io

GitHub serves a user's root address only from a repository named **`THEBEST1278.github.io`**. Rename
this repository to that name (Settings › General › Repository name), then turn on Pages (Settings ›
Pages › Deploy from a branch › `main` / root). The courses keep their addresses
(`thebest1278.github.io/Learn-Russian-Pimsleur-Style/`), because a project site's path always wins over
the user site.


Course content: CC BY-SA 4.0, built on [Learn Thai by Ear](https://github.com/NewhopeLaw/learn-thai) by NewhopeLaw.
