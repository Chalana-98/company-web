# CoreDigit X

Next.js company site with a shared [project showcase](./app/components/Work.tsx) and [service catalogue](./app/components/Services.tsx). Construction Tracker and HireLens AI are personal projects, not client endorsements. Their previews are stored in `public/work`.

The [Working with us section](./app/components/Collaboration.tsx) uses an illustrative [Unsplash photograph](https://images.unsplash.com/photo-1522071820081-009f0129c71c), not a client portrait. Use approved quotes and photos before adding testimonials.

## Getting Started

Run `npm ci` to install dependencies. For contact email delivery, copy `.env.example` to `.env.local` and configure SMTP locally. Then run the development server:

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

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
