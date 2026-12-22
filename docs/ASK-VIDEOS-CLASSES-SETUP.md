# Ask ATHAR, Watch and live classes: what the owner sets up

All three work without any setup, in a safe default state. This page says how to switch on the parts that need you.

## Ask ATHAR (route `#askq`)

Default: **off**. The screen sends the question to the Tayiba Guide, which shows ayahs, du'as and sunnahs with their sources and writes nothing of its own.

To switch on AI-written answers, add these environment variables to the Vercel project and redeploy:

| Variable | Value |
|---|---|
| `ASK_ENABLED` | `1` |
| `AI_GATEWAY_API_KEY` | a Vercel AI Gateway key |
| `ASK_MODEL` | the model id exactly as the AI Gateway model list shows it |
| `ASK_PER_HOUR` | optional, questions per address per hour (default 12) |
| `ASK_ORIGINS` | optional, comma list of allowed sites (default `https://athar-v4-main.vercel.app`) |

Each answer is charged to the AI Gateway account. Remove `ASK_ENABLED` to switch it off again.

What the server does (`web/api/ask.js`): it keeps no questions, limits each address per hour, tells the model not to issue rulings, to name its Qur'an references, and to answer in the question's language. The app checks every reference against the Qur'an text and drops any that do not exist, shows "Written by AI. Not a fatwa" above every answer, and keeps the history on the device only. A question about self-harm never leaves the device; the app shows a safety message instead.

## Watch (route `#watch`)

Edit `web/data/videos.json`. Each entry:

```json
{ "y": "https://youtu.be/VIDEO_ID", "t": { "ar": "العنوان", "en": "Title" }, "by": "Channel", "cat": "quran" }
```

`cat` is one of `quran`, `talks`, `seerah`, `kids`, `docs`. Only list videos whose owners allow embedding and whose content you have checked. Videos play from `youtube-nocookie.com` only after the user presses Play. Users can also add their own YouTube links, kept on their device.

## Live classes (route `#courses`, Live classes tab)

Edit `web/data/classes.json`. Each entry:

```json
{ "id": "tajweed-1", "t": { "ar": "…", "en": "Tajweed for beginners" }, "by": "Teacher name", "start": "2027-01-08T19:00:00+04:00", "mins": 60, "lang": "Arabic", "link": "https://meet.google.com/…" }
```

Classes disappear once they end. Join opens the link; Add to calendar downloads an .ics file. There is no payment anywhere.

## Courses

The six free courses are built in `web/muslim-plus.js` (`COURSES`) from ATHAR's own screens. Add a course by adding an entry there.
