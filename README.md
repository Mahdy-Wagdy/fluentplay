# FluentPlay

Personal, distraction-free English speaking and sentence-immersion PWA (B1 → C1 + Job Interviews).

## Highlights
- **3,877 Oxford B1–C1 Words in Real Sentences** (90.1% clean full sentences) + **FSRS-6 DSR** spaced-repetition scheduler.
- **15 Guided 5-Step Rounds** (Pronunciation in context → Audio-first Shadowing → Translation → Grammar Combine → 5-Turn Conversation).
- **Hands-Free Commute Audio Loop** with delayed shadowing & Screen Wake Lock.
- **3/2/1 STAR Interview Arena** (20 prompts + STAR beat bar + WPM & filler-word analyzer) + **20 No-Freeze Paraphrasing Cards**.
- **Egyptian-Arabic L1 Phonetic Lab** + **HVPT Blind Ear Test** + cross-platform self-recording playback (`audio/mp4` for iOS Safari / `audio/webm` for Chrome).
- **Claude Pro & Gemini Live Synergy** (1-click TSV paste-back + weekly weak-words review prompt).

## Install on iPhone (Safari)
1. Open the GitHub Pages URL in **Safari**.
2. Tap the **Share** icon (`↑`) → **Add to Home Screen** (`إضافة إلى الشاشة الرئيسية`).
3. Launch **FluentPlay** from your Home Screen (works offline, keeps local storage persistent).

## Rebuilding the inlined CSS
Tailwind utilities are prebuilt and inlined in `index.html` (`<style id="tw">`) so the app renders offline.
After adding or changing Tailwind classes, rebuild (needs Node; downloads tailwindcss@3 via npx):

```bash
node scripts/build-css.mjs
```

To check that nothing is missing, without writing anything (exits 1 if a class has no CSS):

```bash
node scripts/build-css.mjs --check
```
