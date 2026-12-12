import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const OUT_DIR = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = 'https://labdocs.atomapps.space';
const PRINTABLE_DIR = path.join(OUT_DIR, 'printable-modules');
const PDF_DIR = path.join(OUT_DIR, 'pdfs');
const TEMP_PROFILE = path.join(os.tmpdir(), 'labdocs-edge-pdf-profile');
const edgeCandidates = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/microsoft-edge',
];
const browser = edgeCandidates.find(candidate => fs.existsSync(candidate));
if (!browser) throw new Error('No headless Chromium/Edge browser found. Printable HTML backups are still available.');

fs.mkdirSync(PRINTABLE_DIR, { recursive: true });
fs.mkdirSync(PDF_DIR, { recursive: true });
fs.mkdirSync(TEMP_PROFILE, { recursive: true });

function slugify(value, fallback = 'untitled') {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70) || fallback;
}

function sha256(buffer) { return crypto.createHash('sha256').update(buffer).digest('hex'); }

async function fetchText(url) {
  const response = await fetch(url, { headers: { 'User-Agent': 'labdocs-public-backup/1.0' } });
  if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText} for ${url}`);
  return response.text();
}

function renderToPdf(htmlFile, pdfFile) {
  return new Promise((resolve, reject) => {
    const args = [
      '--headless=new',
      '--disable-gpu',
      '--disable-extensions',
      '--no-first-run',
      '--no-pdf-header-footer',
      '--allow-file-access-from-files',
      `--user-data-dir=${TEMP_PROFILE}`,
      '--virtual-time-budget=12000',
      `--print-to-pdf=${pdfFile}`,
      pathToFileURL(htmlFile).href,
    ];
    const child = spawn(browser, args, { stdio: 'ignore' });
    const timer = setTimeout(() => { child.kill(); reject(new Error(`Timeout rendering ${htmlFile}`)); }, 90000);
    child.on('error', error => { clearTimeout(timer); reject(error); });
    child.on('close', code => {
      clearTimeout(timer);
      if (code !== 0) return reject(new Error(`Browser exited ${code} for ${htmlFile}`));
      if (!fs.existsSync(pdfFile) || fs.statSync(pdfFile).size === 0) return reject(new Error(`No PDF created for ${htmlFile}`));
      resolve();
    });
  });
}

const rawModuleDir = path.join(OUT_DIR, 'raw', 'modules');
const rawModules = fs.readdirSync(rawModuleDir)
  .filter(name => name.endsWith('.json'))
  .map(name => JSON.parse(fs.readFileSync(path.join(rawModuleDir, name), 'utf8')))
  .sort((a, b) => String(a.id).localeCompare(String(b.id)));

const results = [];
const errors = [];
const usedNames = new Set();

for (let i = 0; i < rawModules.length; i++) {
  const module = rawModules[i];
  const id = module.id;
  const moduleTitle = module.title || `module-${i + 1}`;
  const labTitle = module.lab?.title || 'lab';
  const courseTitle = module.lab?.course?.title || 'course';
  let name = [courseTitle, labTitle, moduleTitle].map(value => slugify(value)).join('--');
  if (usedNames.has(name)) name = `${name}--${id}`;
  usedNames.add(name);

  const printableFile = path.join(PRINTABLE_DIR, `${id}.html`);
  const pdfFile = path.join(PDF_DIR, `${name}.pdf`);
  const printableUrl = `${BASE_URL}/api/modules/${encodeURIComponent(id)}/pdf`;

  try {
    const printableHtml = await fetchText(printableUrl);
    fs.writeFileSync(printableFile, printableHtml, 'utf8');
    await renderToPdf(printableFile, pdfFile);
    const buffer = fs.readFileSync(pdfFile);
    if (buffer.subarray(0, 4).toString() !== '%PDF') throw new Error(`Output is not a PDF: ${pdfFile}`);
    results.push({
      id,
      title: moduleTitle,
      courseTitle,
      labTitle,
      sourceUrl: printableUrl,
      printableHtmlPath: `printable-modules/${id}.html`,
      pdfPath: `pdfs/${name}.pdf`,
      bytes: buffer.length,
      sha256: sha256(buffer),
    });
    console.log(`[${i + 1}/${rawModules.length}] ${courseTitle} / ${labTitle} / ${moduleTitle}`);
  } catch (error) {
    errors.push({ id, title: moduleTitle, sourceUrl: printableUrl, error: error?.message || String(error) });
    console.error(`[${i + 1}/${rawModules.length}] FAILED ${moduleTitle}: ${error?.message || error}`);
  }
}

fs.writeFileSync(path.join(OUT_DIR, 'pdf-index.json'), JSON.stringify(results, null, 2) + '\n');
fs.writeFileSync(path.join(OUT_DIR, 'pdf-errors.json'), JSON.stringify(errors, null, 2) + '\n');
console.log(JSON.stringify({ printableModules: fs.readdirSync(PRINTABLE_DIR).filter(name => name.endsWith('.html')).length, pdfsCreated: results.length, pdfErrors: errors.length, browser }, null, 2));
if (errors.length) process.exitCode = 1;
