# SANAD agent, first stage (3.40.0, branch `claude/sanad-agent`)

Separate version for review. `main` and the live app stay on 3.39.68 until the owner approves.

Files: `web/sanad-agent.js` (agent and panel), `web/sanad-orb.js` (living form, WebGL), `web/sanad-agent.css`. Loaded from `index.html`, cached by `sw.js` (v200). Nothing was removed; the older SANAD screen, its command engine (`sanadParse`) and its refusals stay and run first.

In this stage, all on the device: living form with real states; sees ATHAR's own state with permission; typed tools (open any screen, play, repeat, pause, reciter, text size, tasbih, reminder, bookmark, note, compare, remember, timer, ayah options); plan, approve, act, check, report; undo and activity list; daily brief; reading journal; topic packs from the QUL index; memory the person can read and delete; at most three calm suggestions a day; tap-to-open conversation (stays open until a second tap, two minutes of silence, or leaving the page); spoken replies (never the Qur'an); desktop layout.

Not in this stage: whole screen, camera, wake word, spoken tasbih, cloud AI, recitation checking, photo recognition, connectors, native widgets.

Known limits: reminders follow prayer times (as ATHAR's do) and on the web need ATHAR open; Urdu and Indonesian show English for the new text; microphone, voice and touch need a check on a real phone.

## Answers from outside ATHAR (3.40.5)

Order: ATHAR first. Then, with the person's permission, free hadith sources with no AI: HadeethEnc.com (called from the app, no key). Dorar refused calls from our server (403), so SANAD offers a button that opens Dorar's own search page. Last, AI search of listed sites (`web/api/sanad-web.js`), OFF until the owner sets `WEB_ENABLED` and `AI_GATEWAY_API_KEY`; it costs money. Rulings are still refused first.

Dorar also has a newer official API (tafsir, hadith, aqidah, fiqh, akhlaq) that needs a token requested at dorar.net/en/api-services/request.
