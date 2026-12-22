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
`web/riyad-social.js` screens · `web/api/riyad.js` server entry and passkeys · `web/api/_core.js` every rule · `web/api/_fire.js` Firestore.
Tests: `node --test tools/riyad/core.test.mjs`. Local site with an in-memory database: `node tools/riyad/serve.mjs` beside the Firebase Auth emulator.
