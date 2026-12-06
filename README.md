# Tsunova IT Solutions

Responsive website for Tsunova IT Solutions, a digital design and engineering agency based in Kathmandu, Nepal. The site introduces the company, explains its services and process, presents pricing and concept showcases, and lets prospective clients send an inquiry.

> **Homepage preview**
>
> ![Tsunova IT Solutions homepage showing the RGB-tinted hero, navigation, and statistics section](docs/images/homepage-preview.png)

## Features

- Responsive homepage and pages for Services, Our Work, Pricing, About, and Contact.
- Shared desktop and mobile navigation, custom Tsunova logo mark, and multi-color visual theme.
- Service, pricing, process, industry, and project showcase sections.
- Contact form with client-side validation and server-side validation.
- Contact inquiries are sent from the Express server to `tsunovaitsolution@gmail.com` through Gmail SMTP. SMTP credentials are kept in server environment variables and are not sent to the browser.
- Basic per-IP inquiry rate limiting.

## Tech stack

- React 19, TypeScript, and Vite
- Tailwind CSS 4
- React Router
- Express
- Nodemailer with Gmail SMTP

## Requirements

- Node.js 22 or newer
- npm
- A Gmail App Password to enable contact-form email delivery

## Run locally

1. Install dependencies:

   ```bash
   npm ci --legacy-peer-deps
   ```

2. Create a local environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Configure `SMTP_USER` and `SMTP_APP_PASSWORD` in `.env.local`. See [Email configuration](#email-configuration) below.

4. Start the app:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

The development command starts Express and Vite together so the contact API is available locally. If SMTP credentials are missing or invalid, the form will show an error instead of reporting a false success.

## Email configuration

The API sends every valid contact inquiry to `tsunovaitsolution@gmail.com`. It sets the visitor's email as the reply-to address so you can respond directly.

To create the Gmail credential:

1. Sign in to the Google Account for `tsunovaitsolution@gmail.com`.
2. Enable 2-Step Verification.
3. In the Google Account security settings, create an App Password.
4. Add the values to `.env.local`:

   ```env
   SMTP_USER=tsunovaitsolution@gmail.com
   SMTP_APP_PASSWORD=your-16-character-app-password
   ```

Use the App Password, **not** the account's normal password. Keep `.env.local` private; it is ignored by Git. Never put SMTP credentials in frontend code or commit them to the repository.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Express API and Vite development server. |
| `npm run lint` | Run the TypeScript compiler without emitting files. |
| `npm run build` | Create the optimized frontend build in `dist/`. |
| `npm start` | Start the production Express server; requires a prior build. |
| `npm run preview` | Run Vite's static preview server (does not provide the Express contact API). |

## Production deployment

This app includes a server-side contact API, so deploy it to a **Node.js web service** (such as Render Web Service or Railway), not static-only hosting.

Example service settings:

- **Node version:** 22 or newer
- **Build command:** `npm ci --legacy-peer-deps && npm run build`
- **Start command:** `npm start`

Configure these environment variables in the hosting provider's secret/environment settings:

| Variable | Value |
| --- | --- |
| `NODE_ENV` | `production` |
| `SMTP_USER` | `tsunovaitsolution@gmail.com` |
| `SMTP_APP_PASSWORD` | Gmail App Password |

The hosting platform should provide `PORT`; the server reads it automatically. Do not upload `.env.local` or add SMTP credentials to the build command. After deployment, submit a test inquiry from `/contact` and confirm it reaches the official inbox. Check spam if it does not appear.

Static hosting alone will serve the frontend but cannot run `/api/contact`. If using a static host, the email API must be separately deployed as a serverless function or another backend service.

## Repository layout

```text
src/
  components/   Shared UI sections and components
  config/       Brand and navigation configuration
  data/         Editable service, pricing, project, and other content
  pages/        Route-level pages
server.ts       Express API and production server
docs/images/    Documentation screenshots
```

## Demo content

Some portfolio projects, metrics, team details, and testimonials are demo or placeholder content. Replace or remove those values before presenting them as actual client work or company results. The Work page labels the project concepts as demos.

## Troubleshooting

- **“Inquiry service is not configured yet”** — make sure `SMTP_USER` and `SMTP_APP_PASSWORD` are set in the server environment and restart the service.
- **Email delivery failed** — verify the App Password, Gmail account, and SMTP settings. Never use your normal Gmail password.
- **Contact route works but form API does not** — deploy the Node.js service and API together, or configure a separate backend endpoint. A static host alone cannot deliver email.
