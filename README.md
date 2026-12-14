# EymenLabs AI — Vercel Starter

ChatGPT-inspired multi-provider chat UI with user-supplied Groq and NVIDIA API keys.

## Deploy to Vercel
1. Upload this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the project root at the repository root. The included `vercel.json` configures the static frontend and `/api/chat` function.
4. Deploy. Vercel assigns a `*.vercel.app` address.
5. Open the site → **Ayarlar** → enter your own Groq and/or NVIDIA API key and model ID → save.

## Local development
- Install Node.js and Vercel CLI.
- Run `npm install -g vercel`
- Run `vercel dev`

## Security notes
- API keys are entered in the browser and held in `sessionStorage` for the current tab session. They are sent over HTTPS to `/api/chat` and forwarded to the selected provider. They are not written to server logs or saved in the project files by this starter.
- This is intended as a personal prototype. Do not use it as a public multi-user service without authentication, rate limiting, abuse controls, quotas, and a proper server-side secret-management design. Anyone you give access to the site can use their own key, but the browser-based key flow is not a substitute for a production security review.
- Chat history is stored in the browser's `localStorage` on that device, not synced to an account.
- Google Gemini is not enabled in this starter. Only use it if the developer and intended users meet Google's current API eligibility and terms.
