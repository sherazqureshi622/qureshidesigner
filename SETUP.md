# Qureshi Designer v19 setup

v19 adds Google sign-in, cloud transcription, the admin panel and the Audio Studio.
The site still deploys to Cloudflare Pages, but it now needs a small backend (the `_worker.js` file, already included).

## 1. Create a D1 database
Cloudflare dashboard > Storage and Databases > D1 > Create database (any name).
Then open your Pages project > Settings > Bindings > Add > D1 database. Variable name must be exactly `DB`.
Tables are created automatically on first use.

## 2. Google sign-in
1. Google Cloud Console > APIs and Services > Credentials > Create credentials > OAuth client ID > Web application.
2. Authorised redirect URI: `https://YOUR-DOMAIN/api/auth/google/callback` (add one per domain, including the pages.dev one if you use it).
3. Configure the OAuth consent screen (app name, logo, support email). Publish it so any Google account can sign in.

## 3. Environment variables (Pages > Settings > Variables and Secrets, add as Secrets)
| Name | Value |
|---|---|
| GOOGLE_CLIENT_ID | from step 2 |
| GOOGLE_CLIENT_SECRET | from step 2 |
| SESSION_SECRET | any random string of 32+ characters |
| ELEVENLABS_API_KEY | primary transcription engine (Scribe v2) |
| GROQ_API_KEY | optional fallback (whisper-large-v3) |
| DAILY_MINUTES_LIMIT | optional, minutes per user per day, default 180 (admins are unlimited) |

At least one of the two transcription keys is needed for the accurate cloud engine. Without either, the app quietly uses the old on-device model.
Redeploy after adding variables.

## 4. Deploy
Dashboard direct upload: drag the unzipped folder (keep `_worker.js` at the root), or use `wrangler pages deploy .`.

## 5. Admin panel
Sign in with `uqeditorofficial@gmail.com` or `sherazsarfraz62@gmail.com`, then open `/admin` (also linked in the account menu).
Anyone else gets a 404 there. Shows sign-in logs with timestamps (Pakistan time), users with photo and details, traffic analytics and system status. Individual users can be blocked.

## Notes
- Audio Studio (`/audio/`) runs entirely in the browser; nothing is uploaded.
- Analytics are first-party and count real visitors only (bots filtered, no IP stored).
- Captions audio is sent to ElevenLabs or Groq for transcription and is not stored by this site.
- MP3 export uses lamejs (LGPL-3.0).
