# The Kant Quiz

A browser-based multiple-choice quiz game on the **life and works of Immanuel Kant** (1724–1804).

![Topic: Immanuel Kant](https://img.shields.io/badge/topic-Immanuel%20Kant-c9a14a)

## Features

- 🎓 **14 questions** covering Kant's biography, epistemology, ethics, and political philosophy
- 🔢 **4 choices** per question, exactly one correct
- 📈 **Increasing difficulty** — questions are ordered Easy → Medium → Hard → Expert
- 💡 Instant feedback with a short explanation after every answer
- 🏛️ A final score with a Kant-themed verdict
- 🪶 No dependencies, no build step — pure HTML, CSS, and JavaScript

## Play it

Open `index.html` in any modern browser. That's it.

Or serve it locally:

```bash
cd kant-quiz
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

| File | Purpose |
|------|---------|
| `index.html` | Page markup and screen layout |
| `style.css` | Styling and theme |
| `quiz.js` | Quiz engine (state, rendering, scoring) |
| `questions.js` | The question bank, sorted from easiest to hardest |

## Extending it

Add or edit questions in `questions.js`. Each entry has this shape:

```js
{
  difficulty: "Medium",          // shown as a badge: Easy | Medium | Hard | Expert
  question: "…",
  choices: ["…", "…", "…", "…"], // exactly four
  answer: 2,                       // index (0–3) of the correct choice
  explanation: "…"                // shown after answering
}
```

Keep the array ordered from easiest to hardest so difficulty ramps up during play.
