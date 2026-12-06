<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/2170802f-583b-4778-80bf-1cf84244fa72

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm ci --legacy-peer-deps`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Configure `SMTP_USER` and `SMTP_APP_PASSWORD` in `.env.local` to enable contact-form email delivery:
   - In the Google Account for `tsunovaitsolution@gmail.com`, enable 2-Step Verification.
   - Open Google Account → Security → App passwords and create an app password.
   - Set `SMTP_USER=tsunovaitsolution@gmail.com` and `SMTP_APP_PASSWORD` to that app password (without spaces).
   - Do not use your normal Gmail password or commit `.env.local`.
4. Run the app:
   `npm run dev`

Contact-form inquiries are sent server-side to `tsunovaitsolution@gmail.com`. The Gmail credentials remain on the server and are never included in the browser bundle. Without SMTP configuration, the server reports that email delivery is unavailable and the form does not show a false success message.

## Deploy

This project includes an Express API for the contact form, so deploy it as a Node.js web service (for example, Render Web Service or Railway), not as a static-only site.

Use these commands on the hosting provider:

- Build command: `npm ci --legacy-peer-deps && npm run build`
- Start command: `npm start`
- Node.js: 22 or newer

Set these environment variables in the hosting provider's dashboard (never commit them):

- `NODE_ENV=production`
- `SMTP_USER=tsunovaitsolution@gmail.com`
- `SMTP_APP_PASSWORD` = the Gmail App Password
- `GEMINI_API_KEY` only if the deployed app uses Gemini
- `APP_URL` = the deployed public URL, if needed by the app

The host provides `PORT`; the server reads it automatically. After deployment, open `/contact`, submit a test inquiry, and confirm the email arrives in the official inbox. Check spam if needed. If the site is deployed to static hosting, the `/api/contact` endpoint will not run; use a Node.js host or deploy a compatible serverless API instead.
