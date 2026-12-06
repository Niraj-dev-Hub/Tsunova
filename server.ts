import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

dotenv.config({ path: ['.env.local', '.env'] });

const app = express();
const rootDir = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT) || 3000;
const recipient = 'tsunovaitsolution@gmail.com';
const rateLimitWindowMs = 15 * 60 * 1000;
const rateLimitMax = 5;
const submissionsByIp = new Map<string, { count: number; resetAt: number }>();

app.use(express.json({ limit: '10kb' }));

app.post('/api/contact', async (req: Request, res: Response) => {
  const now = Date.now();
  const clientIp = req.ip || 'unknown';
  let rateLimit = submissionsByIp.get(clientIp);

  if (!rateLimit || rateLimit.resetAt <= now) {
    rateLimit = { count: 0, resetAt: now + rateLimitWindowMs };
    submissionsByIp.set(clientIp, rateLimit);
  }

  if (rateLimit.count >= rateLimitMax) {
    res.status(429).json({ error: 'Too many inquiries. Please try again later.' });
    return;
  }

  rateLimit.count += 1;
  if (submissionsByIp.size > 1000) {
    for (const [ip, entry] of submissionsByIp) {
      if (entry.resetAt <= now) submissionsByIp.delete(ip);
    }
  }

  const { fullName, email, businessName, serviceRequired, budgetRange, projectDetails } =
    req.body ?? {};

  const isText = (value: unknown): value is string => typeof value === 'string';
  if (
    !isText(fullName) ||
    !isText(email) ||
    !isText(businessName) ||
    !isText(serviceRequired) ||
    !isText(budgetRange) ||
    !isText(projectDetails)
  ) {
    res.status(400).json({ error: 'Please complete the inquiry form and try again.' });
    return;
  }

  const name = fullName.trim();
  const replyEmail = email.trim();
  const business = businessName.trim();
  const service = serviceRequired.trim();
  const budget = budgetRange.trim();
  const details = projectDetails.trim();

  if (
    name.length < 2 ||
    name.length > 120 ||
    replyEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyEmail) ||
    business.length > 120 ||
    service.length < 1 ||
    service.length > 120 ||
    budget.length > 120 ||
    details.length < 15 ||
    details.length > 5000
  ) {
    res.status(400).json({ error: 'Please check the inquiry details and try again.' });
    return;
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpAppPassword = process.env.SMTP_APP_PASSWORD;
  if (!smtpUser || !smtpAppPassword) {
    console.error('Contact email is not configured: SMTP_USER or SMTP_APP_PASSWORD is missing.');
    res.status(503).json({
      error: 'The inquiry service is not configured yet. Please contact us by email or WhatsApp.',
    });
    return;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: smtpUser,
      pass: smtpAppPassword,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Tsunova Website" <${smtpUser}>`,
      to: recipient,
      replyTo: { name, address: replyEmail },
      subject: `New website inquiry: ${service.replace(/[\r\n]/g, ' ')}`,
      text: [
        'New inquiry received from the Tsunova IT Solutions website.',
        '',
        `Name: ${name}`,
        `Email: ${replyEmail}`,
        `Business / Organization: ${business || 'Not provided'}`,
        `Service: ${service}`,
        `Budget: ${budget || 'Not provided'}`,
        '',
        'Project details:',
        details,
      ].join('\n'),
    });

    res.status(200).json({ message: 'Your inquiry has been sent successfully.' });
  } catch (error) {
    console.error('Contact inquiry email delivery failed:', error);
    res.status(502).json({
      error: 'We could not send your inquiry right now. Please try again or contact us directly.',
    });
  } finally {
    transporter.close();
  }
});

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof SyntaxError) {
    res.status(400).json({ error: 'The inquiry request was invalid. Please try again.' });
    return;
  }
  console.error('Request handling failed:', error);
  res.status(500).json({ error: 'Something went wrong. Please try again.' });
});

const isProduction =
  process.env.NODE_ENV === 'production' || process.argv.includes('--production');

if (isProduction) {
  const distDir = path.join(rootDir, 'dist');
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
} else {
  const vite = await createViteServer({
    configFile: path.join(rootDir, 'vite.config.ts'),
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(port, '0.0.0.0', () => {
  console.log(`Tsunova app listening on http://localhost:${port}`);
});
