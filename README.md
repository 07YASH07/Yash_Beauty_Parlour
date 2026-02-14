# Yash Beauty Parlour

Luxury beauty salon website for Yash Beauty Parlour, Bareilly, Uttar Pradesh. 32+ years of expertise in bridal makeup, airbrush makeup, hair styling, skin treatments, and nail services.

## Getting Started

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

**Required for booking form email notifications (Nodemailer/SMTP):**
- `BOOKING_EMAIL` - Email address to receive booking requests
- `SMTP_HOST` - SMTP server (e.g., smtp.gmail.com)
- `SMTP_PORT` - Usually 587 (TLS) or 465 (SSL)
- `SMTP_USER` - Your email address
- `SMTP_PASS` - App password (for Gmail, use an [App Password](https://support.google.com/accounts/answer/185833))

Then run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
