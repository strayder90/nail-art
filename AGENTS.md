# Nail Art Studio website

Static site built with Astro, Tailwind and TypeScript. Use React only for parts that need interaction. A push to `master` goes straight to the live site, so do not commit, push or deploy unless asked.

All visible text is in Serbian, in Latin script. Contact details, services and booking steps are in `src/data/studio.ts`. The fonts in `src/assets/fonts` contain only Latin and Serbian letters.

## Tests are part of every change

Add or update tests in the same change as the code, without being asked:

- **Playwright** (`e2e/`) for everything a visitor can see or do: a new page or section, navigation, the gallery, the booking form including its errors, and anything that differs between phone and desktop. `every-page.spec.ts` already checks each page for errors, accessibility and sideways scrolling, so do not repeat that. Run an extra axe check for states that open later, such as menus and dialogs.
- **Vitest** (`src/**/*.test.ts` or `.test.tsx`, next to the code) for logic and React components. Test behavior through Testing Library, as a visitor would use it.
- **A bug fix** starts with a test that fails because of the bug.

Every test must be able to fail for a real reason. Do not write tests that only raise coverage, repeat the code, or check fixed styling. A pure text or color change may only need existing tests updated.

Coverage of lines, statements, functions and branches stays at 90% or more. Never lower a minimum, exclude code, skip a test or add a delay to make a check pass. Fix the cause.

## Speed

Lighthouse must score at least 95 for performance and 100 for accessibility, best practices and SEO, on mobile and desktop. Prefer HTML and CSS over client JavaScript. Put images in `src/` and use Astro's `<Image>` with real sizes. Build mobile first.

## Before you say it is done

Run `docker compose run --rm checks`. Report failures and anything you could not check.

## Private files

Never read, print or commit `.env` files or service account keys. Everything in the built site is public.
