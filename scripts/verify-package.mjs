import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { Window } from 'happy-dom';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function verifyEsmOutput(tmpDir) {
  const win = new Window();
  const prevDocument = globalThis.document;
  const prevElement = globalThis.Element;
  const prevHTMLElement = globalThis.HTMLElement;
  globalThis.document = win.document;
  globalThis.Element = win.Element;
  globalThis.HTMLElement = win.HTMLElement;

  try {
    const loaderPath = path.join(tmpDir, 'consumer.mjs');
    fs.writeFileSync(loaderPath, "export { Calendar } from '@jpvmrcd/calendar';\n", 'utf8');
    const { Calendar } = await import(pathToFileURL(loaderPath).href);
    assert.equal(typeof Calendar, 'function', 'ESM Calendar export must be a function');

    const container = win.document.createElement('div');
    win.document.body.appendChild(container);

    let clickedDate;
    let headerCount = 0;
    let cellCount = 0;
    const calendar = new Calendar(container);
    calendar.options.onHeaderCellAdded = ({ th, day }) => {
      headerCount += 1;
      th.textContent = day;
    };
    calendar.options.onCellAdded = ({ td, dateISOString }) => {
      cellCount += 1;
      td.textContent = dateISOString.slice(-2);
    };
    calendar.options.onDateClicked = ({ dateISOString }) => {
      clickedDate = dateISOString;
    };
    calendar.render(2021, 5);

    assert.equal(calendar.year, 2021, 'ESM calendar.year should match rendered year');
    assert.equal(calendar.month, 5, 'ESM calendar.month should match rendered month');
    assert.equal(headerCount, 7, 'ESM onHeaderCellAdded should run 7 times');
    assert.equal(cellCount, 30, 'ESM onCellAdded should run 30 times for June 2021');
    assert.ok(container.querySelector('table'), 'Expected <table> element in ESM output');
    assert.ok(container.querySelector('thead'), 'Expected <thead> element in ESM output');
    assert.ok(container.querySelector('tbody'), 'Expected <tbody> element in ESM output');

    const targetCell = container.querySelector('td[data-date="2021-06-15"]');
    assert.ok(targetCell, 'Expected td[data-date="2021-06-15"] in ESM output');

    targetCell.dispatchEvent(new win.MouseEvent('click', { bubbles: true }));
    assert.equal(clickedDate, '2021-06-15', 'onDateClicked should receive clicked date ISO string');

    return container.innerHTML;
  } finally {
    if (prevDocument === undefined) {
      delete globalThis.document;
    } else {
      globalThis.document = prevDocument;
    }
    if (prevElement === undefined) {
      delete globalThis.Element;
    } else {
      globalThis.Element = prevElement;
    }
    if (prevHTMLElement === undefined) {
      delete globalThis.HTMLElement;
    } else {
      globalThis.HTMLElement = prevHTMLElement;
    }
    await win.close();
  }
}

async function verifyIifeBundle(stagedPkgDir, expectedHtml) {
  const bundlePath = path.join(stagedPkgDir, 'dist/calendar.min.js');
  const bundleCode = fs.readFileSync(bundlePath, 'utf8');
  const win = new Window();

  try {
    const sandbox = {
      document: win.document,
      Element: win.Element,
      HTMLElement: win.HTMLElement,
    };
    // Runtime smoke test for the IIFE bundle (node:vm is not a security isolation boundary).
    vm.runInNewContext(bundleCode, sandbox);

    const Calendar = sandbox.jpvmrcd?.calendar?.Calendar;
    assert.equal(typeof Calendar, 'function', 'IIFE jpvmrcd.calendar.Calendar must be a function');

    const container = win.document.createElement('div');
    win.document.body.appendChild(container);

    let clickedDate;
    let headerCount = 0;
    let cellCount = 0;
    const calendar = new Calendar(container);
    calendar.options.onHeaderCellAdded = ({ th, day }) => {
      headerCount += 1;
      th.textContent = day;
    };
    calendar.options.onCellAdded = ({ td, dateISOString }) => {
      cellCount += 1;
      td.textContent = dateISOString.slice(-2);
    };
    calendar.options.onDateClicked = ({ dateISOString }) => {
      clickedDate = dateISOString;
    };
    calendar.render(2021, 5);

    assert.equal(calendar.year, 2021, 'IIFE calendar.year should match rendered year');
    assert.equal(calendar.month, 5, 'IIFE calendar.month should match rendered month');
    assert.equal(headerCount, 7, 'IIFE onHeaderCellAdded should run 7 times');
    assert.equal(cellCount, 30, 'IIFE onCellAdded should run 30 times for June 2021');
    assert.equal(container.innerHTML, expectedHtml, 'IIFE output should match ESM output');

    const targetCell = container.querySelector('td[data-date="2021-06-15"]');
    targetCell.dispatchEvent(new win.MouseEvent('click', { bubbles: true }));
    assert.equal(
      clickedDate,
      '2021-06-15',
      'IIFE onDateClicked should receive clicked date ISO string',
    );
  } finally {
    await win.close();
  }
}

function verifyDeclarationTypes(tmpDir, stagedPkgDir) {
  const pkg = JSON.parse(fs.readFileSync(path.join(stagedPkgDir, 'package.json'), 'utf8'));
  assert.equal(pkg.main, './index.js', 'package.json "main" must be "./index.js"');
  assert.equal(pkg.types, './index.d.ts', 'package.json "types" must be "./index.d.ts"');

  const consumerPath = path.join(tmpDir, 'consumer.ts');
  const consumerSource = [
    'import {',
    '  Calendar,',
    '  type CalendarOptions,',
    '  type OnCellAddedArgs,',
    '  type OnDateClickedArgs,',
    '  type OnHeaderCellAddedArgs,',
    "} from '@jpvmrcd/calendar';",
    '',
    'const options: CalendarOptions = {',
    "  dayNames: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],",
    "  startDay: 'Mon',",
    '  onHeaderCellAdded: ({ th, day }: OnHeaderCellAddedArgs) => {',
    '    th.textContent = day;',
    '  },',
    '  onCellAdded: ({ td, dateISOString }: OnCellAddedArgs) => {',
    '    td.textContent = dateISOString;',
    '  },',
    '  onDateClicked: ({ event, dateISOString }: OnDateClickedArgs) => {',
    '    void event.type;',
    '    void dateISOString;',
    '  },',
    '};',
    '',
    'const minimalOptions: CalendarOptions = {',
    "  dayNames: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],",
    '};',
    '',
    "const el = document.createElement('div');",
    'const calendar = new Calendar(el);',
    'calendar.options = minimalOptions;',
    'calendar.render();',
    'calendar.render(2021);',
    'calendar.options = options;',
    'calendar.render(2021, 5);',
    'const year: number | undefined = calendar.year;',
    'const month: number | undefined = calendar.month;',
    'void year;',
    'void month;',
    '',
  ].join('\n');

  fs.writeFileSync(consumerPath, consumerSource, 'utf8');

  const tscPath = path.resolve(rootDir, 'node_modules/typescript/bin/tsc');
  const modes = [
    ['esnext', 'bundler'],
    ['nodenext', 'nodenext'],
  ];

  for (const [mod, resolution] of modes) {
    try {
      execFileSync(
        process.execPath,
        [
          tscPath,
          '--noEmit',
          '--strict',
          '--target',
          'es2022',
          '--module',
          mod,
          '--moduleResolution',
          resolution,
          '--lib',
          'es2022,dom',
          consumerPath,
        ],
        { cwd: tmpDir, stdio: 'pipe' },
      );
    } catch (err) {
      const stdout = err.stdout ? err.stdout.toString('utf8') : '';
      const stderr = err.stderr ? err.stderr.toString('utf8') : '';
      throw new Error(
        `Declaration consumer typecheck (${resolution}) failed:\n${stdout}${stderr}`.trim() ||
          err.message,
      );
    }
  }
}

function runNpmPackDryRun(tmpCache) {
  const packArgs = ['pack', '--dry-run', '--json', '--ignore-scripts', '--cache', tmpCache];

  if (
    process.env.npm_execpath &&
    path.basename(process.env.npm_execpath).toLowerCase() === 'npm-cli.js'
  ) {
    return execFileSync(process.execPath, [process.env.npm_execpath, ...packArgs], {
      cwd: rootDir,
      encoding: 'utf8',
    });
  }

  const nodeBinDir = path.dirname(process.execPath);
  const npmCliCandidates = [
    path.resolve(nodeBinDir, 'node_modules/npm/bin/npm-cli.js'),
    path.resolve(nodeBinDir, '../lib/node_modules/npm/bin/npm-cli.js'),
  ];
  const npmCliPath = npmCliCandidates.find((candidate) => fs.existsSync(candidate));
  if (npmCliPath) {
    return execFileSync(process.execPath, [npmCliPath, ...packArgs], {
      cwd: rootDir,
      encoding: 'utf8',
    });
  }

  if (process.platform === 'win32') {
    throw new Error(
      'Unable to locate npm-cli.js on Windows; run this script via "npm run test:package".',
    );
  }

  return execFileSync('npm', packArgs, {
    cwd: rootDir,
    encoding: 'utf8',
  });
}

function verifyTarballContents() {
  const tmpCache = fs.mkdtempSync(path.join(os.tmpdir(), 'calendar-npm-cache-'));
  try {
    const rawOutput = runNpmPackDryRun(tmpCache);

    const parsed = JSON.parse(rawOutput);
    const entries = Array.isArray(parsed) ? parsed : Object.values(parsed);
    assert.equal(entries.length, 1, 'Expected single pack result');

    const files = entries[0]?.files;
    assert.ok(Array.isArray(files), 'Expected files array in npm pack output');
    const filePaths = files.map((file) => file.path).sort();
    const expectedFiles = [
      'LICENSE',
      'README.md',
      'dist/calendar.min.js',
      'index.d.ts',
      'index.js',
      'package.json',
    ];
    assert.deepStrictEqual(filePaths, expectedFiles, 'Unexpected files in npm tarball');

    for (const artifactPath of ['dist/calendar.min.js', 'index.js', 'index.d.ts']) {
      const entry = files.find((file) => file.path === artifactPath);
      assert.ok(entry.size < 10_000, `Unexpected ${artifactPath} size: ${entry.size} bytes`);
    }

    return filePaths;
  } finally {
    fs.rmSync(tmpCache, { recursive: true, force: true });
  }
}

const packedFiles = verifyTarballContents();
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'calendar-verify-pkg-'));
try {
  fs.writeFileSync(
    path.join(tmpDir, 'package.json'),
    JSON.stringify({ name: 'calendar-consumer', private: true, type: 'module' }),
    'utf8',
  );
  const stagedPkgDir = path.join(tmpDir, 'node_modules/@jpvmrcd/calendar');
  for (const relPath of packedFiles) {
    const destPath = path.join(stagedPkgDir, relPath);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.copyFileSync(path.resolve(rootDir, relPath), destPath);
  }

  const esmHtml = await verifyEsmOutput(tmpDir);
  await verifyIifeBundle(stagedPkgDir, esmHtml);
  verifyDeclarationTypes(tmpDir, stagedPkgDir);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

console.log('Package verification passed (ESM, IIFE, types, tarball allowlist & size).');
