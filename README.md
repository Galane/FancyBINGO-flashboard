# FancyBINGO-flashboard
Video BINGO flashboard for use with physical balls in a mechanical blower or ball cage.

A responsive, multi-page Bingo flashboard and session management system built for live hall play using physical balls in a mechanical blower. Designed to scale cleanly to any TV, monitor, or projector with zero scrollbars.

*Inspired by [richmarisa/bingo-display](https://github.com/richmarisa/bingo-display).*

---

## Features

* **Three-Tier Hall Workflow (Prevents Accidental Mid-Game Edits):**
  * **Master Setup (`master-setup.html`):** Graphical 5×5 play pattern editor, session round count configuration, Bingo paper color assignments, Special Payout / Jackpot round flags, and JSON configuration backup/restore.
  * **Daily Lineup (`daily-lineup.html`):** Pre-session setup for entering the progressive **Main Jackpot ($)**, **Max Balls** limit, and assigning patterns to each round with live 5×5 preview thumbnails.
  * **Live Flashboard (`flashboard.html`):** Clean, zero-scroll 1–75 audience display with large **Last Ball Called** readout, live ball counter, paper color badge, winning pattern preview, and automatic prize/jackpot switching.
* **Dynamic Prize & Progressive Jackpot Tracking:**
  * Displays the **Round Pot ($)** during regular rounds and **Special Pot ($)** during special games (such as *Any Two Lines*).
  * Automatically switches to the **Main Jackpot ($)** and counts down remaining balls during the **Blackout (Coverall)** round—dropping to the **Mini Jackpot ($)** if the ball limit is passed.
* **Smart Call-History Undo & Auto-Save:**
  * Clicking an already-called number unmarks it and automatically reverts the green **Last Ball Called** highlight to the true previous ball.
  * Saves active board state in `localStorage` so accidental page refreshes do not wipe an ongoing game.
* **Pure Vanilla HTML, CSS, & JavaScript:** Runs offline directly from a local folder with no web server, Node.js, or external dependencies required.

---

## Quick Start & Folder Setup

1. Download or clone all project files into a single folder on your Windows PC (recommended path: `C:\FancyBingo\`).
2. Open **`master-setup.html`** first to customize your play patterns, round count, and paper colors.
3. Before each session, open **`daily-lineup.html`** to set tonight's jackpot values and round patterns.
4. Click **Save & Open Flashboard** to launch **`flashboard.html`** starting fresh on **Game 1**, then press **`F11`** for full-screen display.

> **Important Browser Requirement:** Use **Microsoft Edge** or **Google Chrome**. Do **not** use Mozilla Firefox—Firefox isolates `localStorage` per individual `file://` HTML page, which prevents saved rounds, colors, and patterns from syncing across the three pages.

---

## Windows Full-Screen / App Mode Launcher

To launch Fancy Bingo without browser address bars or tabs, save the following script to your Desktop as **`Launch Fancy Bingo.bat`** (assuming your files are in `C:\FancyBingo\`):

```bat
@echo off
set "TARGET=file:///C:/FancyBingo/daily-lineup.html"

if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --app="%TARGET%"
    exit /b
)

if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --app="%TARGET%"
    exit /b
)

start "" "%TARGET%"
```

---

## Project Files

| File | Purpose |
| :--- | :--- |
| `master-setup.html` | Admin editor for patterns, round counts, paper colors, and JSON export/import |
| `daily-lineup.html` | Pre-session editor for progressive jackpot settings and tonight's pattern lineup |
| `flashboard.html` | Live full-screen audience display and post-headcount payout controls |
| `bingo-style.css` | Shared responsive viewport styling |
| `bingo-data.js` | Shared `localStorage` state engine and starter patterns/rounds |

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
