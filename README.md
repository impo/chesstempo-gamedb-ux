# ChessTempo Game Database UX

A userscript that improves the [ChessTempo game database](https://chesstempo.com/game-database/).

> **Light theme only.** It is built and tested against ChessTempo's light theme. On the dark theme, expect wrong colors.

## Changes (highlights)

- **Contrast:** text, links, focus rings and controls meet WCAG AA. Light-orange text and outlines become a darker orange.
- **Layout:** on wide screens the board is centered, with search and the opening explorer on the left and the move list and engine on the right. The games list fills the rest of the window.
- **Games list:** denser rows, a sticky header, and long entries end in an ellipsis. The hover popup appears only for entries that are cut off.
- **Stable panels:** the move list, engine lines and opening explorer no longer resize or push the page around as you play through a game.
- **Game header:** stays compact. Click its blank space to switch between the players and the event details.
- **Dialogs:** Advanced Search, Settings, Board Settings and Setup Board are tighter and vertically centered, and they keep one size across tabs.
- **Opening previews:** the preview board appears just above the opening name's link instead of over the whole cell.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/). In current Chrome, also turn on "Allow User Scripts" in Tampermonkey's extension details.
2. Open `dist/chesstempo-gamedb-ux.user.js` and install it.

## Build

```sh
npm install
npm run build   # src/*.scss → dist/
```

## License

[MIT](LICENSE)
