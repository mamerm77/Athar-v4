# SANAD agent, first stage (3.40.0, branch `claude/sanad-agent`)

Separate version for review. `main` and the live app stay on 3.39.68 until the owner approves.

Files: `web/sanad-agent.js` (agent and panel), `web/sanad-orb.js` (living form, WebGL), `web/sanad-agent.css`. Loaded from `index.html`, cached by `sw.js` (v200). Nothing was removed; the older SANAD screen, its command engine (`sanadParse`) and its refusals stay and run first.

In this stage, all on the device: living form with real states; sees ATHAR's own state with permission; typed tools (open any screen, play, repeat, pause, reciter, text size, tasbih, reminder, bookmark, note, compare, remember, timer, ayah options); plan, approve, act, check, report; undo and activity list; daily brief; reading journal; topic packs from the QUL index; memory the person can read and delete; at most three calm suggestions a day; tap-to-open conversation (stays open until a second tap, two minutes of silence, or leaving the page); spoken replies (never the Qur'an); desktop layout.

Not in this stage: whole screen, camera, wake word, spoken tasbih, cloud AI, recitation checking, photo recognition, connectors, native widgets.

Known limits: reminders follow prayer times (as ATHAR's do) and on the web need ATHAR open; Urdu and Indonesian show English for the new text; microphone, voice and touch need a check on a real phone.
