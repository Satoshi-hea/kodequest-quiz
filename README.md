# KodeQuest — HTML, CSS & JavaScript Trainer

Interactive quiz web app designed to practice **HTML**, **CSS**, and **JavaScript** fundamentals with gamification features and persistent progress tracking. Built with pure HTML, CSS, and Vanilla JavaScript (no external frameworks).

## Features

- **150 Questions** across HTML, CSS, and JavaScript (or mixed rounds)
- **Gamification:** XP, levels, answer streaks, streak bonuses, and achievement badges
- **Daily Streak & Freezes:** Tracks daily activity and allows saving your streak with freezes
- **Review Mistakes Mode:** Automatically saves missed questions so you can revisit and master them later
- **Light / Dark Theme:** Manual theme toggle with persistence
- **Persistent Progress:** All stats, mastery, mistakes, streaks, and theme preferences are saved in `localStorage`
- **Responsive & Clean UI:** Hides the topbar during active quiz rounds and works smoothly on mobile and desktop screens

## Tech Stack

- **HTML5**
- **CSS3** (custom properties for theming, responsive grid/flex layouts)
- **Vanilla JavaScript** (`localStorage` API, DOM manipulation)

## Project Structure

```text
kodequest-quiz/
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── questions.js
├── index.html
└── README.md