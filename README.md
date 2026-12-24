# Monster Collector

A tile-based creature-collecting game for the browser, inspired by classic handheld monster-catching RPGs. Written from scratch in TypeScript on a plain HTML5 canvas, with no game engine and no runtime dependencies.

> **Early development.** You can walk around a small test map. Creatures and battles are still to come, and the art is placeholder.

## What works

- Smooth, grid-based movement with walking animation
- Keyboard input that doesn't depend on layout or Caps Lock
- Maps made of any number of stacked tile layers
- Tile definitions that control where you can walk

## Getting started

You need [Node.js](https://nodejs.org/) 20.19+ or 22.12+.

```sh
git clone https://github.com/FenrisuIven/monster-hunter.git
cd monster-hunter
npm install
npm run dev
```

Then open the address shown in the terminal.

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Check types and build for production |
| `npm run preview` | Preview the production build         |

## Controls

| Key                           | Action |
| ----------------------------- | ------ |
| `W` `A` `S` `D` or arrow keys | Move   |

## Project structure

```
public/assets/   Sprite sheets
src/
  main.ts        Canvas setup and game loop
  data/          Tile definitions
  helpers/       Input, map, player, sprites and rendering
  types/         Shared types
```

## Roadmap

- [x] Movement, collision and animation
- [x] Layered tile maps
- [x] Camera and larger maps
- [x] Maps made in [Tiled](https://www.mapeditor.org/), with terrain edges
- [ ] Characters and dialogue
- [ ] Creatures, battles and catching
- [ ] Saving and loading
- [ ] Menus and sound

## Built with

[TypeScript](https://www.typescriptlang.org/), [Vite](https://vite.dev/) and the [Canvas 2D API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API).
