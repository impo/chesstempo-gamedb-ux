# ChessTempo DB UX overhaul

A userscript to improve UX on the [game DB](https://chesstempo.com/game-database/).

> **Light theme only.**

## Sample screenshot
<img width="1280" height="635" alt="CT database picture" src="https://github.com/user-attachments/assets/046e5fd4-3973-4431-938d-680bf3c75a11" />

## Major changes

- **Layout:** Opening explorer, board, notation+engine laid out in three columns above the games list
- **Games list:** Improved content density and sticky header
- **Stable panels:** The notation, engine, and opening explorer no longer push the page around.
- **Dialogs:** Modal dialogs have tighter spacing and render vertically centered.
- **Contrast:** Many elements recolored to meet accessibility standards for contrast.
- **Game header:** Click its blank space to switch between the players and the event details.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/). In current Chrome, also turn on "Allow User Scripts" in Tampermonkey's extension details.
2. [Install the userscript](https://raw.githubusercontent.com/impo/chesstempo-gamedb-ux/master/dist/chesstempo-gamedb-ux.user.js). Tampermonkey checks the same link for updates.

## Build

```sh
npm install
npm run build   # src/*.scss → dist/
npm run watch   # rebuild on changes
npm run check   # Stylelint + Prettier
```

For development, install the generated `dev.user.js` in Tampermonkey instead of the release script (turn on "Allow access to file URLs" in its extension details). It loads this checkout's `dist/` build, so a rebuild plus a page reload shows changes.

## License

[MIT](LICENSE)
