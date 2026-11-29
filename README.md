# Revise Aloud 🎤

**Explain what you revised. Revise Aloud tells you if it's right.**

Students preparing for professional exams in commerce, medicine and engineering revise alone, usually late at night.
They read a chapter, feel they've understood it, and move on. Nobody checks until the exam.

Revise Aloud is a voice tutor that listens. The student explains a chapter aloud in English, Hindi, Telugu
or a mix of them, and the app replies within a minute:

- ✅ **What you got right**
- 🔶 **What you missed**
- 📘 **Mistakes students often make in this chapter**
- ❓ **One follow-up question** on the weakest point, answered by voice
- 🏁 **A clear verdict:** "This chapter is ready" or "Revise this part again: …"

Every check is saved on the device in **History**.

🔗 **Try it live:** https://tadurvishwanath.github.io/revise-aloud/ (open in Chrome or Edge and allow the microphone)
🎬 **Demo video:** https://youtu.be/XZB92a9FlEc

## Run it (one command)

```bash
docker compose up --build
```

Then open **http://localhost:3000** in **Chrome or Edge** and allow the microphone.

No API keys are needed. Speech recognition and the spoken replies run in the browser, and the checking is done by
the app's own engine. Without a mic, tap **"No mic? Try a sample answer"** to see the full flow.

Without Docker, run `npm start` (Node 18 or later). To run the tests, use `npm test`.

### Optional AI tutor note
If you set `OPENAI_API_KEY`, the feedback screen also shows a short AI-written tutor note:

```bash
OPENAI_API_KEY=sk-... docker compose up --build
```

Without a key, the app shows *"AI key not set · built-in checker"* and everything else works the same way.

## The voice flow

1. Tap the mic. The app asks: *"Which chapter did you revise today?"*
2. Say the chapter, for example "heart" or "fixed cost". The app picks it and says: *"Explain it to me in your own words."*
3. Speak for up to 2 minutes, with a live transcript and timer on screen.
4. The app says *"Let me check"* and matches your explanation against the chapter's key points by meaning,
   not exact words, in English, Hindi and Telugu.
5. It shows and speaks the three feedback cards, in the language you used.
6. It asks one follow-up question, which you answer by voice.
7. It gives a verdict and saves it to History.

## When things go wrong

| Situation | What the app does |
|---|---|
| Noise or unclear audio | *"I couldn't hear that clearly. Please say it once more."* It keeps what was already captured |
| Misheard subject term ("fix cost", "very able") | A glossary fixes it to "fixed cost" or "variable". If it's still unsure, the app asks *"Did you mean …?"* (yes or no by voice) |
| Mixed languages | Accepted fully. The app never asks you to switch language |
| 8 seconds of silence | *"Shall I check now, or do you want to continue?"* |
| Explanation fits another chapter | *"This sounds like The Human Heart. Did you mean that chapter?"* |
| Answer under 15 words | *"Tell me a little more. Can you give one example from daily life?"* |
| Speech fails twice, or mic is blocked | A text box appears as a backup |
| Browser without speech support | Typing mode and sample answers still work |

## Sample chapters

| Field | Chapter |
|---|---|
| Commerce | Fixed Cost vs Variable Cost |
| Medicine | The Human Heart |
| Engineering | Basics of Electricity |

Each chapter has 6 key points, 3 common mistakes, a glossary of mishearings and a follow-up question per point.
They are in `public/js/chapters.js`, so a teacher can add a chapter by copying one block.

## Project structure

```
server.js              Small Node web server with no dependencies, plus an optional AI endpoint
public/index.html      Three screens: Home, Feedback, History
public/styles.css      Navy and gold design with large buttons, built for phones
public/js/app.js       Voice flow, error handling, feedback, history
public/js/engine.js    Checking engine: meaning matching, glossary, chapter detection, verdict
public/js/chapters.js  Sample chapter data
tests/engine.test.js   Tests for the checking engine (npm test)
docker-compose.yml     One-command start
```

## Built with
- Web Speech API (browser speech recognition and text-to-speech, en-IN / hi-IN / te-IN)
- Plain JavaScript and Node.js, with no frameworks and no paid services needed to run
- Optional: an OpenAI model for the tutor note

Built for the **India Runs on Voice** hackathon (Scaler × Wispr Flow), Education track.
