## Cold Case (Web Game)

Cold Case is a browser-based detective game built with React (Vite + TypeScript). You investigate locations, discover clues by entering keywords, and your progress persists via localStorage.

### Tech
- React 18 + TypeScript
- Vite dev/build tool
- LocalStorage for save data (counter, selected location, notes, checkpoints)

### Getting Started
1. Install dependencies:
```bash
npm install
```
2. Start the dev server:
```bash
npm run dev
```
3. Open the URL shown in the terminal (typically http://localhost:5173).

### Scripts
- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview production build

### Gameplay Overview
- Tabs: Investigate, Map, Notes, System
  - Investigate: Shows current location, description, photo area, and an entry bar. Enter keywords tied to the current location to uncover clues.
  - Map: Choose one of four locations (Old Farmhouse, Cemetary, Couty Jail, Quary). Selection is saved.
  - Notes: Displays discovered notes from investigation steps.
  - System: Shows controls for the demo counter and Reset.

### Progression
- Investigation steps must be completed in order (1 → 2 → 3).
- When a keyword matches at the correct location:
  - A clue toast appears ("Clue Found!").
  - A note is added to the Notes tab.
  - A checkpoint is recorded.
- Non-matching entries briefly show "you found nothing." on Investigate.

### Persistence (localStorage keys)
- `coldcase:location` – current selected location
- `coldcase:notes` – array of discovered notes
- `coldcase:checkpoints` – array of completed step numbers
- `coldcase:counter` – demo counter value (System tab)

### Project Structure (key files)
- `index.html` – app entry
- `vite.config.js` – Vite configuration
- `src/main.tsx` – React mount + global styles
- `src/ui/App.tsx` – main UI, tabs, logic
- `src/styles.css` – theme and layout

### Notes
- This is a minimal prototype: visuals emulate manila folders, typewritten pages, and grayscale photos.
- Location names and spellings reflect initial design data; can be adjusted as desired.


