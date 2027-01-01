This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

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

## Languages

English is the default (`/about`); Spanish lives under `/es` (`/es/about`). The archive is English only.

To add a bilingual page, for example `/music`:

1. Write the page once in `app/views/Music.tsx`, taking a `lang` prop.
2. Add `app/(en)/music/page.tsx` and `app/es/music/page.tsx`, copying the ones for `about`.
3. Add it to `PAGES` in `lib/i18n.ts`. This puts it in the menu and turns on its language switcher.
4. Put short text in the `en` and `es` dictionaries in `lib/i18n.ts` (a missing Spanish entry is a type error), and longer text in `content/music.md` and `content/music.es.md`. Without the `.es.md` file, the Spanish page shows the English text.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
