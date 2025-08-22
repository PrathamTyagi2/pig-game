# 🐷 Pig Game

A simple, fun, and fast-paced two‑player dice game built with **HTML, CSS, and JavaScript**. First to reach the target score wins — but roll a 1 and you lose your round points!

---

## 🎮 Overview

Pig is a classic turn‑based dice game where players take turns to **Roll** or **Hold**:

* **Roll** adds the dice value (2–6) to your **current (round) score**.
* If you roll a **1**, your **current score resets to 0** and the **turn passes** to the other player.
* **Hold** banks your **current score** into your **total score** and passes the turn.
* First player to reach the **Target Score** (default: **100**) wins.

This project is great for practicing **DOM manipulation**, **events**, **state management**, and **game logic** in vanilla JavaScript.

---

## ✨ Features

* Two‑player gameplay with active player highlighting
* Roll, Hold, and New Game controls
* **Configurable Target Score** (optional input)
* Dice animation and current/total score UI
* Keyboard shortcuts (optional): `R` = Roll, `H` = Hold, `N` = New Game
* Persistent last target score via `localStorage` (optional)

> Tip: If you haven’t implemented some features yet, keep them here as a **Roadmap** below.

---

## 🧰 Tech Stack

* **HTML5** for structure
* **CSS3** for layout and styling
* **JavaScript (ES6+)** for game logic & DOM updates

---

## 📦 Getting Started

### 1) Clone or download

```bash
# using git
git clone https://github.com/<your-username>/pig-game.git
cd pig-game
```

### 2) Open in a browser

Just open `index.html` directly in your browser, or use a local server:

```bash
# VS Code Live Server (recommended)
# Right‑click index.html → "Open with Live Server"
```

> No build tools required. It’s a pure HTML/CSS/JS app.

---

## 🕹️ How to Play

1. **New Game** resets all scores and sets Player 1 as active.
2. **Roll Dice** to accumulate **current score** (but risk rolling a 1!).
3. **Hold** to add the **current score** to **your total** and pass the turn.
4. The first player to reach the **Target Score** wins.

**Optional:** Set a custom **Target Score** (e.g., 50, 100, 200) before you start.

---

## 📁 Folder Structure

```
pig-game/
├─ index.html
├─ css/
│  └─ style.css
├─ js/
│  └─ script.js
├─ assets/
│  └─ dice-1.png ... dice-6.png
└─ README.md
```

---

## 🧪 Key Concepts Demonstrated

* Querying and updating DOM (`document.querySelector`, `textContent`, `classList`)
* Event handling for buttons & keyboard
* Game state & turn management
* Guard clauses and resetting state
* Basic persistence with `localStorage` (optional)

---

## 🛠️ Scripts / Commands (Optional)

If you add basic tooling:

```json
// package.json (optional)
{
  "name": "pig-game",
  "version": "1.0.0",
  "scripts": {
    "serve": "live-server .",
    "lint": "eslint ."
  }
}
```

---

## 🧭 Roadmap

* [ ] Sound effects for roll/hold/win
* [ ] Mobile‑first responsive layout improvements
* [ ] Dark mode toggle
* [ ] Animated dice roll with CSS or canvas
* [ ] Single‑player mode vs. basic AI

---

## 🐞 Troubleshooting

* **Buttons not working?** Check the console for errors and verify your selectors match the HTML.
* **Dice image not changing?** Confirm your image paths (e.g., `assets/dice-3.png`).
* **Scores not updating?** Ensure numbers are parsed correctly and state variables reset on new game.

---

## 🖼️ Screenshots
<img width="1440" height="900" alt="Screenshot 2025-08-22 at 2 13 03 PM" src="https://github.com/user-attachments/assets/ed6be576-5340-42fe-be8b-8a3880d3420b" />



* *Game board*
* *Rolling a dice*
* *Winner state*

---

## 🔗 Demo

If deployed (GitHub Pages / Netlify):

* **Live Demo:** https\://<your-username>.github.io/pig-game/

---

## 🤝 Contributing

PRs welcome! For major changes, open an issue first to discuss what you’d like to change.

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and share.

---

## 🙌 Acknowledgements

* Inspired by the classic **Pig** dice game
* Thanks to the web dev community for feedback and ideas
