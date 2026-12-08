# Bib Scacchi 🤖♞

A chess-learning web app for young children who can't read yet. Bib the robot explains everything out loud in Italian, French or English.

## Run it on your computer

```powershell
python -m http.server 8765
```

Then open http://localhost:8765. A mobile-sized browser window is best.

## Put it on a phone

The app is plain static files (no build step), so any static host works:

- **GitHub Pages**, **Netlify** or **Cloudflare Pages**: upload this folder and open the HTTPS link on the phone.
- On the phone, use **"Add to Home screen"** to install it like an app. It then works offline.

Installing and offline mode need HTTPS (or `localhost`).

## Where data is saved

Everything is saved in the browser on that device (`localStorage`, key `bib.state`).
**Parent area → Backup** exports all data to a `.json` file. **Import** restores it on another device, and the last import can be undone once.

Parent area: **press and hold the ⚙️ button for 1.5 seconds** on the home screen.

## Project layout

| File | What it does |
|---|---|
| `js/lessons.js` | Planets and lesson steps (add new lessons here) |
| `js/i18n.js` | Everything Bib says, in it / fr / en |
| `js/chess.js` | Piece moves and the "can this puzzle still be finished?" check |
| `js/engine.js` | Full game rules (castling rights, en passant, draws) and Bib's opponent brain |
| `js/play.js` | The game-against-Bib screen |
| `js/board.js` | The board on screen |
| `js/pieces.js` | Piece drawings: robot and classic styles |
| `js/bib.js` | Bib the robot and the speech bubble |
| `js/speech.js` | Text-to-speech |
| `js/robot.js` | The child's own robot, built from parts |
| `js/storage.js` | Saving, export, import |
| `sw.js` | Offline support. **Bump `VERSION` when you change files.** |

## Roadmap

1. ✅ Phase 1: Bib, planet map, Pawn and Rook lessons, garage, parent area, backup
2. ✅ Bishop, Queen, Knight and King planets · 🎯 Robot hunt planet (10 levels: pick the right robot to capture the target)
3. ✅ Surprise planet (promotion, castling) and Checkmate planet (check, checkmate in one)
4. ✅ Chip the robot dog planets: 🛡️ protect your robot, 🪙 robot coins (piece values), 🏁 golden opening rules, 🍴 forks, 👻 en passant
5. ✅ Full games against Bib (🎮 on the home screen): 3 strengths, hint, undo, auto-saved game in progress
6. ✅ Play with Daddy: two players on one phone, Bib as referee, score kept
