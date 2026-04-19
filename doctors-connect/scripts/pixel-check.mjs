import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { chromium } from 'playwright';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const workspaceRoot = path.resolve(projectRoot, '..');
const outputDir = path.join(projectRoot, 'pixel-check');

const routes = {
  desktop: {
    width: 1440,
    height: 4043,
    reference: path.join(workspaceRoot, 'figma assests', 'Landing Page.png'),
    output: path.join(outputDir, 'rendered-desktop.png'),
    diff: path.join(outputDir, 'diff-desktop.png'),
  },
  mobile: {
    width: 412,
    height: 6202,
    reference: path.join(workspaceRoot, 'figma assests', 'mobile landing page.png'),
    output: path.join(outputDir, 'rendered-mobile.png'),
    diff: path.join(outputDir, 'diff-mobile.png'),
    deviceScaleFactor: 1,
  },
};

const mode = process.argv[2] ?? 'all';
const targets = mode === 'all' ? ['desktop', 'mobile'] : [mode];
const baseUrl = process.env.PIXEL_CHECK_URL ?? 'http://127.0.0.1:5173';

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

for (const target of targets) {
  if (!routes[target]) {
    console.error(`Unknown mode: ${target}. Use desktop, mobile, or all.`);
    process.exitCode = 1;
    continue;
  }

  const config = routes[target];

  if (!fs.existsSync(config.reference)) {
    console.error(`Reference not found: ${config.reference}`);
    process.exitCode = 1;
    continue;
  }

  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: {
      width: config.width,
      height: Math.min(config.height, 1200),
    },
    deviceScaleFactor: config.deviceScaleFactor ?? 1,
  });

  try {
    await page.goto(baseUrl, { waitUntil: 'networkidle', timeout: 45000 });
    await page.evaluate(() => window.scrollTo(0, 0));

    // Stabilize rendering for deterministic screenshots.
    await page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation: none !important;
          transition: none !important;
          caret-color: transparent !important;
        }
      `,
    });

    await page.screenshot({
      path: config.output,
      fullPage: true,
    });
  } catch (error) {
    console.error(`Failed to capture ${target} screenshot:`, error.message);
    process.exitCode = 1;
    await browser.close();
    continue;
  }

  await browser.close();

  const rendered = PNG.sync.read(fs.readFileSync(config.output));
  const reference = PNG.sync.read(fs.readFileSync(config.reference));

  if (rendered.width !== reference.width || rendered.height !== reference.height) {
    console.error(
      `[${target}] Dimension mismatch. Rendered: ${rendered.width}x${rendered.height}, ` +
        `Reference: ${reference.width}x${reference.height}`,
    );
    process.exitCode = 1;
    continue;
  }

  const diff = new PNG({ width: reference.width, height: reference.height });
  const diffPixels = pixelmatch(
    reference.data,
    rendered.data,
    diff.data,
    reference.width,
    reference.height,
    {
      threshold: 0.1,
      includeAA: true,
    },
  );

  fs.writeFileSync(config.diff, PNG.sync.write(diff));

  const totalPixels = reference.width * reference.height;
  const diffPercent = ((diffPixels / totalPixels) * 100).toFixed(3);
  const strictPass = Number(diffPercent) <= 2.0;

  console.log(
    `[${target}] Diff pixels: ${diffPixels} / ${totalPixels} (${diffPercent}%). ` +
      `Strict pass (<=2%): ${strictPass ? 'PASS' : 'FAIL'}`,
  );

  if (!strictPass) {
    process.exitCode = 1;
  }
}
