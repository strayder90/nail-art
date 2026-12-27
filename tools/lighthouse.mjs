// Runs Lighthouse three times per page on mobile and desktop and compares the middle score with the minimum.
import console from 'node:console';
import { execFile } from 'node:child_process';
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import process from 'node:process';
import { promisify } from 'node:util';
import { chromium } from '@playwright/test';
import { preview } from 'astro';
import { pages } from './pages.mjs';

const minimums = { performance: 95, accessibility: 100, 'best-practices': 100, seo: 100 };
const metrics = ['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time'];
const directory = '.playwright/lighthouse';
const median = (values) => values.sort((a, b) => a - b)[1];

async function audit(page, profile, file) {
  const html = await readFile(`dist${page.replace(/\/$/, '/index.html')}`, 'utf8');
  await promisify(execFile)(process.execPath, [
    'node_modules/lighthouse/cli/index.js', `http://127.0.0.1:${server.port}${page}`, '--quiet', '--output=json', '--output=html',
    `--output-path=${file}`, '--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage',
    ...(profile === 'desktop' ? ['--preset=desktop'] : []),
    // A page that is hidden from search engines on purpose would otherwise fail SEO.
    ...(/<meta name="robots" content="noindex"/.test(html) ? ['--skip-audits=is-crawlable'] : []),
  ], { env: { ...process.env, CHROME_PATH: chromium.executablePath() }, timeout: 120_000 });
  const report = JSON.parse(await readFile(`${file}.report.json`, 'utf8'));
  if (report.runtimeError) throw new Error(report.runtimeError.message);
  return report;
}

await mkdir(directory, { recursive: true });
const server = await preview({ server: { host: '127.0.0.1', port: 4332 } });
try {
  // The error page is not a page visitors look for.
  for (const page of pages.filter((path) => path !== '/404.html')) {
    for (const profile of ['mobile', 'desktop']) {
      const name = page.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home';
      const reports = [];
      for (let run = 1; run <= 3; run++) {
        reports.push(await audit(page, profile, `${directory}/${name}-${profile}-${run}`));
      }
      const results = Object.entries(minimums).map(([category, minimum]) => {
        const scores = reports.map((report) => report.categories[category].score);
        if (!scores.every(Number.isFinite)) throw new Error(`No ${category} score for ${page}`);
        const score = Math.round(median(scores) * 100);
        if (score < minimum) process.exitCode = 1;
        return `${category} ${score}${score < minimum ? ` (FAILED, minimum ${minimum})` : ''}`;
      });
      const timings = metrics.map((metric) =>
        `${metric} ${median(reports.map((report) => report.audits[metric].numericValue)).toFixed(2)}`);
      const line = `${page} ${profile}: ${results.join(', ')}`;
      console.log(`${line}\n  ${timings.join(', ')}`);
      if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, `- ${line}\n`);
    }
  }
} finally {
  await server.stop();
}
