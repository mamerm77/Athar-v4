# Turning on the رياض المسلم community

The community is built and live in the code, but it stays off until these values exist in Vercel.
Nothing is sent anywhere before that.

## 1. Firebase (console.firebase.google.com)
1. Create a project, for example `athar-riyad`.
2. **Build > Authentication > Get started > Sign-in method**: turn on **Google**, and **Email/Password** together with **Email link (passwordless sign-in)**.
3. **Authentication > Settings > Authorised domains**: add `athar-v4-main.vercel.app`.
4. **Build > Firestore Database > Create database**: choose a region near your users and **Production mode**. Leave the rules as they are; they block all direct access, which is correct, because only the server uses the database.
5. **Project settings > General > Your apps > Web (</>)**: register an app. Keep the page open for `apiKey`, `authDomain`, `projectId` and `appId`.
6. **Project settings > Service accounts > Generate new private key**: a file downloads. It is a secret. Never put it in GitHub, a chat or an email.

## 2. Vercel (project athar-v4-main > Settings > Environment Variables, Production)
| Name | Value |
|---|---|
| FIREBASE_PROJECT_ID | projectId |
| FIREBASE_WEB_API_KEY | apiKey |
| FIREBASE_AUTH_DOMAIN | authDomain |
| FIREBASE_APP_ID | appId |
| FIREBASE_CLIENT_EMAIL | `client_email` in the downloaded file |
| FIREBASE_PRIVATE_KEY | `private_key` in the downloaded file, mark as Sensitive |
| RIYAD_ADMINS | emails of your moderators, separated by commas |
| RIYAD_METHODS | `google,email,passkey` (add `apple` and `phone` later) |
| RIYAD_WORDS | optional: words to refuse, separated by commas |

Then redeploy.

## 3. Later
- **Apple**: needs a paid Apple Developer account; turn it on in Firebase, then add `apple` to RIYAD_METHODS.
- **Phone**: needs the Firebase pay-as-you-go plan (each SMS costs money); turn it on, set the allowed countries, then add `phone`.
- **Passkeys** are tied to the web address. If you move to your own domain, set RIYAD_ORIGINS to it; people add their passkey again there.

## How it is built
`web/riyad-social.js` screens · `web/riyad-media.css` reels, cards and pages · `web/api/riyad.js` server entry and passkeys · `web/riyad-core.js` every rule (re-exported by `web/api/_core.js`; the browser demo runs the same file) · `web/riyad-demo.js` the demo on one device · `web/api/_fire.js` Firestore.
Tests: `node --test tools/riyad/*.test.mjs`. Local site with an in-memory database: `node tools/riyad/serve.mjs` beside the Firebase Auth emulator.

## Reels, videos, cards, pages and sharing (3.7)
- **Posts** can be text, a photo, a card (ayah, dhikr, hadith, du‘a or plain, five colours), a video (up to 5 minutes) or a reel (up to 60 seconds). Videos are at most 15 MB.
- **Videos** are sent in 512 KB pieces and kept in Firestore beside the other data, so nothing extra has to be set up. Playback asks for byte ranges, which iPhone Safari needs. Each view reads about two pieces per second of seeking, so for many viewers move videos to Firebase Storage or Vercel Blob later; only `vup` and `video()` in `riyad-core.js` would change.
- **Pages**: a trusted member creates one; a moderator approves it in Review. Anyone can follow it. The owner posts as the page. An **open** page takes posts from every member, under their own name.
- **Sharing**: Share opens a menu: to my profile, onto a page, outside ATHAR (a picture card for text and cards, the system share sheet or a copied link for photos and videos), or copy link. A link looks like `…/#ryt/<post id>`.
- **Moderation** is the same as for other posts: a new member's first 3 posts wait; three reports hide a post, its photo and its video until a moderator decides; pages can be reported.
- **Demo**: while the server says the community is off, the Riyad tab offers "Try the community". It runs `riyad-core.js` inside the app with a small database in IndexedDB, sample people, pages and posts, and you as moderator. Nothing is sent. Once the Vercel values above are set, the real service starts and the demo is switched off by itself.
