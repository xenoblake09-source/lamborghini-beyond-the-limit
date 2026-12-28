# Lamborghini: Beyond the Limit

An unofficial, fan-made concept website about the Lamborghini Revuelto.
It is not affiliated with, endorsed by or connected to Automobili Lamborghini S.p.A.

React 19, Vite, TypeScript, Tailwind CSS 4, GSAP (ScrollTrigger, SplitText), Lenis, Framer Motion and Lucide.

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Deploy to Vercel

From the dashboard:

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Vercel detects Vite. Keep the defaults (`npm run build`, output `dist`) and press **Deploy**.

From the terminal:

```bash
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

No environment variables are needed. `vercel.json` sets the build and image caching.
After the first deployment, change `og:image` in `index.html` to the full URL
(for example `https://your-domain.com/images/og.jpg`) so link previews work everywhere.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data/carData.ts` | All copy, specifications, the image manifest and photo credits |
| `src/lib/motion.ts` | GSAP setup, smooth scrolling and the shared reveal and parallax behaviour |
| `src/components/` | One file per section |
| `src/components/ui/` | Responsive photo and magnetic button |
| `public/images/` | AVIF at three widths and one WebP fallback for each photo |

## Photography

Every photo shows a real Revuelto, used under a Creative Commons or Pexels licence.
Authors, sources and licences are in `carData.ts` and in the site footer. Keep the
credits if you publish the site: the CC BY and CC BY-SA licences require them.

## Specifications

Figures come from Lamborghini's launch press document (29 March 2023) and its current
Revuelto brochure. They can vary by market.
