# Pokémon GO Collection Manager

A complete offline, browser-based collection manager for Poké Genie CSV exports. Open `index.html` and manage transfer decisions, raid teams, PvP candidates, trades, and collection statistics without uploading data anywhere.

## Installation

1. Clone or download this repository.
2. Open `pokemon-manager/index.html` in a modern browser.
3. No npm, build step, CDN, account, or network connection is required.

## Usage

- Drag a Poké Genie CSV onto the import panel or use **Browse CSV**.
- The app parses the file locally and remembers only the last file name.
- Use instant search and checkbox filters to narrow the collection.
- Visit **Transfer Assistant** for KEEP / REVIEW / TRANSFER recommendations with explanations.
- Tune scoring rules in **Settings**. Preferences are stored in LocalStorage.

## Screenshots

- Dashboard: `assets/screenshot-dashboard.png` placeholder.
- Transfer Assistant: `assets/screenshot-transfer.png` placeholder.
- Statistics: `assets/screenshot-statistics.png` placeholder.

## Project structure

```text
pokemon-manager/
  index.html
  css/      modular styles for layout, cards, tables, dashboard, settings
  js/       ES modules for parsing, storage, scoring, pages, and canvas charts
  icons/    reserved for local icons
  assets/   reserved for screenshots and future local assets
```

## Architecture

Business logic lives in `parser.js`, `storage.js`, and `scoring.js`. UI modules render individual sections. `charts.js` uses the Canvas API directly, keeping the project dependency-free and future-ready.

## Future roadmap

- Team Builder
- Evolution Planner
- Candy Calculator
- Mega Planner
- Rocket Counter Guide
- Gym Defender Rankings
- Raid Boss Counter Recommendations
- OCR Screenshot Import
- Progressive Web App support
- Optional Cloud Sync
