# Memory Match

A card-flipping memory game: find all 8 pairs in as few moves as you can.

## How to play

- Click or tap a card to flip it, then flip a second one.
- Matching pairs stay face up; others flip back.
- Your best (fewest moves) is saved in the browser.

## Run it

Open `index.html` in any browser. There's nothing to install and no build step.

To play it online, turn on GitHub Pages for this repo (**Settings → Pages → Deploy from a branch → `main`**). It will be at `https://<your-username>.github.io/memory-match/`.

## How it works

The 16 cards are 8 emoji pairs shuffled with a Fisher-Yates shuffle. A short lock stops you flipping a third card while a wrong pair is still showing.

## Files

- `index.html`: page layout
- `style.css`: shared colors and buttons
- `game.js`: all the game logic
