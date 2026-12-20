# Support needs map

A self-guided mental health tool that leads with **the support a person needs**, not a diagnosis label. Someone describes what's hard; the tool suggests three places to start, tailored to their barriers and preferences, and shows a map of how their answers connect to supports. Labels appear last, folded away.

Built for anyone (not one person). Adults, US-focused for phone numbers and services. It is a reflection tool, not medical advice, and the link weights are an untested draft that needs clinician review.

## Files

No build step: open `index.html` in a browser, straight from disk.

- `index.html`: the page markup. Loads the three files below.
- `style.css`: all styling.
- `data.js`: content and weights only (supports, clues, symptom areas, options, wording, safety groups). This is the file for clinical review. Uses top-level `var` so the lists are globals that `app.js` reads.
- `app.js`: the logic (scoring, building the page, events, saving), wrapped in a block so its names stay private. Sections are marked with `// ===== ... =====` comments.
- `tests/personas.py`: Playwright runner. Loads made-up people into localStorage and prints each one's top three supports, the rest of the ranking and any warnings shown. Run after any change to weights or rules. Set `CHROMIUM=/path/to/chrome` to use a browser that's already installed.

Formatting: Prettier with `--print-width 100 --single-quote --arrow-parens avoid` on `app.js`, `data.js` and `style.css`.

## Page flow (top to bottom)

1. Intro + short disclaimer (links to "About this tool" at the bottom)
2. **What feels hardest?** Pick up to 3 of 6 categories, numbered 1–3 by priority, with "Move up" to reorder. "Something not listed?" box. Self-harm button (shows 988/911 box).
3. **Which symptoms fit?** All symptom areas in the chosen categories, pick any number
4. **More about your symptoms** One collapsible block per picked symptom: how often it gets in the way, "What's it like?" clues
5. **Which has the biggest impact?** Drag (pointer events, handle) or ↑/↓ to order picked symptoms. Starts auto-sorted from the answers above.
6. **What's hardest to do?** Up to 3 daily-life areas (WHODAS-style)
7. Optional background (timeline, body and medicine, life now, what helped)
8. **Make it fit you** Barriers to *getting* help, preferred kinds of support, therapy/medicine history, "Who could you lean on?" names. Changes the cards below.
9. **Three places to start** Cards, plus a "Keep doing" list and "Show 3 more" (adds three cards at a time)
10. **For your summary** Two free-text boxes that only go into the copied summary
11. **Your map** Lines from answers (left) to supports (right), top three brightest
12. **About this tool** Full disclaimer

## Data model (`data.js`)

Every entry has named fields; the comment above each list in `data.js` says what each field shows.

- `N` supports: `{name, meaning, steps, helpers, check, labels, alone}` (`alone` 1 = can be tried alone)
- `Q` clues: `{text, links: {support: weight 1–3}}`
- `A` symptom areas: `{name, links, clues}`
- `GP` the 6 categories: `[{name, areas}]` (position matters: saved `k` stores indexes)
- `D` "hardest to do" items: `{text, links}`
- `B` background clue groups `[{name, clues}]`; `BG` (in `app.js`) is all their clue ids
- `X` "Make it fit you" options `{label, tip?}`; `XG` groups them `[{question, options}]`
- `RB` / `STOP` roadblocks for "What got in the way of doing it?" / "What made you stop?": `{label, tip}`, where `tip` may be a function `(support id, S)`
- `DG` extra options on "Hands-on daily help", ordered by the person's answers: `{heading, ideas}`
- `ASK` plain-language phrases for the "message you could send"
- `URG`, `PIN`, `MED`, `THER`, `CLIN` groups of supports that safety rules and tips apply to
- `GR`, `H`, `TR`, `RS`, `T` answer wording

Saved state `S` lives in localStorage under `support-map-2` (older `support-map-1` answers are migrated). Key fields: `k` ranked categories, `a` picked areas, `g` frequency per area, `c` clues, `o`/`man` manual impact order, `d` hardest-to-do, `x` fit answers, `h` support level per support, `tr`/`rs` tried status and result, `skip`, `keep`, `rb` roadblocks, `ez` "what would make it easier", `f` free-text boxes, `u` self-harm flag. Any change to stored keys must keep old saves loading (see `start()`).

## Scoring

- Each node (area, clue, hardest-to-do item, background clue) adds `weight × multiplier` to the supports it links to.
- Multiplier comes from the person's **impact order**: 1.6 for the top symptom down to 0.8 for the last. Clues take the max multiplier of the areas they sit under. Hardest-to-do items use 1.5; background uses 1.
- Auto impact order: category priority, then frequency, then number of clues picked; ties go to whichever symptom was picked first.
- The top-ranked symptom is guaranteed a support in the top three (unless urgent supports fill it or it was moved down).
- "Tried before, it helped" adds +2. "Show me the next option" after "didn't help" subtracts 3. "Keep doing" removes a support from the list.

## Safety rules (do not weaken without clinical review)

- **Urgency is never affected by ranking.** `now` (danger from someone), `soon` (prompt clinical visit) and `rhythm` (high-energy spells) are pinned to the top based on raw, unweighted signals only.
- **Never trimmed:** `now`, `soon`, `rhythm`, `eat`, `subs`, `peri` keep their full steps and helpers regardless of "No energy", "On my own first" or "I can do this myself".
- **When someone says they aren't safe now,** names from "Who could you lean on?" are hidden from every card (the named person may be the risk). No "message you could send" for `now`.
- Warning boxes: self-harm (988/911), pregnancy/after birth with confusion, voices or high energy (care today), injury or head injury (red-flag symptoms, get checked).
- Medical-trauma note appears on clinician-involving supports when "It happened during medical care" is picked.
- Never suggest stopping a medicine; withdrawal from alcohol or sedatives is flagged as dangerous.
- Values from people's typing are escaped (`esc`) before going into HTML.

## UI rules learned the hard way

- Answering on a card must not move cards. `hold` freezes the displayed list while someone answers "Have you tried this?" / "How did it go?" / roadblocks; it clears on any other change and on "Show more". Changes to the lineup happen only on explicit buttons ("Show me the next option", "Move to my keep-doing list").
- Free-text boxes that don't change suggestions must say so, or live in "For your summary".
- Tips that point to another control (e.g. "choose I need a hand") should only appear when that control isn't already set.
- Phone first: 44px targets, 16px inputs, no sideways scroll at 390px.

## Open items

- Clinician review of every link and weight (highest priority)
- Possible "Safety plan" support when the self-harm flag is set
- "Hands-on daily help" may be over-weighted via "Looking after myself"
- One question per screen on phones may suit people who are struggling
- Children/teens need a separate version
- Non-US numbers and services
- Legal/clinical-governance review of the disclaimer before sharing publicly
