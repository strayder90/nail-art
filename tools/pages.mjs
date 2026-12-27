import { globSync } from 'node:fs';

// The address of every page in the built site, so new pages are checked without listing them anywhere.
export const pages = globSync('**/*.html', { cwd: 'dist' })
  .map((file) => '/' + file.replace(/(^|\/)index\.html$/, '$1'))
  .sort();

if (pages.length === 0) throw new Error('No pages in dist/. Run "npm run build" first.');
