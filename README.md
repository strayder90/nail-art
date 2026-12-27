# nail-art

A modern, luxurious Nail Art Studio website designed to showcase beauty, creativity, and elegance. Featuring a stunning black and purple aesthetic, responsive design, manicure services, nail art gallery, customer testimonials, and easy appointment booking. Built to deliver a premium beauty experience with every detail.

Live: https://nail-art-97.web.app

Built with Astro, Tailwind and TypeScript, with React for interactive parts.

## See it on your computer

```bash
docker compose up -d
```

Then open http://localhost:4330. The page updates by itself when you change a file. Stop it with `docker compose down`.

## Change the content

| What | Where |
|---|---|
| Name, phone, Instagram, services, booking steps, nail colors and styles | `src/data/studio.ts` |
| Gallery photos and their descriptions | `src/assets/photos/` and `src/data/works.ts` |
| The sections of the pages | `src/components/` |
| Colors and shared styles | `src/styles/global.css` |

Bookings open WhatsApp with a message to the phone number in `studio.ts`. The site itself stores nothing.

## Checks

```bash
docker compose run --rm checks
```

| Check | What must pass |
|---|---|
| Lint and types | No ESLint or TypeScript errors |
| Unit tests | At least 90% coverage of the code in `src/` |
| Playwright | Chrome, Firefox, Safari, Android and iPhone |
| Lighthouse | Performance 95, everything else 100, on mobile and desktop |

After a run, open the reports in `.playwright/` and `coverage/`. The rules for adding tests are in [AGENTS.md](AGENTS.md).

## Publish

Every push to `master` runs all checks on GitHub and publishes the site to Firebase Hosting only if they pass. There is no staging. The deploy needs the repository secret `FIREBASE_SERVICE_ACCOUNT_NAIL_ART`.
