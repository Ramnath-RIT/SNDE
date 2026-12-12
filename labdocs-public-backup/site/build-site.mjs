import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT_DIR = path.dirname(fileURLToPath(import.meta.url));
const BACKUP_ROOT = path.dirname(OUT_DIR);
const BASE_URL = 'https://labdocs.atomapps.space';
const ORIGINAL_CSS_URL = BASE_URL + '/_next/static/immutable/chunks/2zcc688-v5l8w.css';
const ORIGINAL_MEDIA_BASE = BASE_URL + '/_next/static/immutable/media/';

function ensureDir(dir) { fs.mkdirSync(dir, { recursive: true }); }
function readJson(file) { return JSON.parse(fs.readFileSync(file, 'utf8')); }
function writeJson(file, value) { fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n', 'utf8'); }
function copyDir(source, target) {
  if (!fs.existsSync(source)) return;
  fs.cpSync(source, target, { recursive: true, force: true });
}

function slugify(value, fallback = 'untitled') {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70) || fallback;
}

function findOutputCourse(full, rawCourse) {
  return full.courses.find(course => course.title.trim() === String(rawCourse.title || '').trim()) || null;
}
function findOutputLab(course, rawLab) {
  return course?.labs.find(lab => lab.title.trim() === String(rawLab.title || '').trim()) || null;
}
function findOutputModule(lab, rawModule) {
  return lab?.modules.find(module => module.title.trim() === String(rawModule.title || '').trim()) || null;
}

function deepRewrite(value, replacements) {
  if (typeof value === 'string') {
    let output = value;
    for (const [from, to] of replacements) output = output.split(from).join(to);
    return output;
  }
  if (Array.isArray(value)) return value.map(item => deepRewrite(item, replacements));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, deepRewrite(child, replacements)]));
  }
  return value;
}

async function downloadOriginalTheme() {
  const response = await fetch(ORIGINAL_CSS_URL, { headers: { 'User-Agent': 'labdocs-local-site/1.0' } });
  if (!response.ok) throw new Error(`Unable to download original CSS: HTTP ${response.status}`);
  let css = await response.text();

  const fontNames = new Set();
  for (const match of css.matchAll(/url\((?:['"])?\.\.\/media\/([^)'"]+)/g)) {
    fontNames.add(match[1].replace(/["']$/g, ''));
  }

  // Current upstream CSS uses unquoted url(../media/...); handle quoted forms too.
  for (const match of css.matchAll(/url\(["']\.\.\/media\/([^"']+)["']\)/g)) fontNames.add(match[1]);

  css = css.replace(/url\((['"]?)\.\.\/media\//g, 'url($1/fonts/');

  const fontsDir = path.join(OUT_DIR, 'fonts');
  ensureDir(fontsDir);
  for (const name of fontNames) {
    const cleanName = name.replace(/^['"]|['"]$/g, '');
    const remoteUrl = ORIGINAL_MEDIA_BASE + cleanName;
    const localPath = path.join(fontsDir, cleanName);
    const fontResponse = await fetch(remoteUrl);
    if (!fontResponse.ok) {
      console.warn(`Could not download font ${remoteUrl}: HTTP ${fontResponse.status}`);
      continue;
    }
    fs.writeFileSync(localPath, Buffer.from(await fontResponse.arrayBuffer()));
  }

  fs.writeFileSync(path.join(OUT_DIR, 'original-theme.css'), css, 'utf8');
  return { fontsDownloaded: fontNames.size };
}

async function main() {
  ensureDir(OUT_DIR);
  ensureDir(path.join(OUT_DIR, 'media'));

  const full = readJson(path.join(BACKUP_ROOT, 'atom-labdocs-public-full.json'));
  const mediaIndex = readJson(path.join(BACKUP_ROOT, 'media-index.json'));
  const assetErrors = fs.existsSync(path.join(BACKUP_ROOT, 'asset-errors.json'))
    ? readJson(path.join(BACKUP_ROOT, 'asset-errors.json'))
    : [];
  const pdfIndex = fs.existsSync(path.join(BACKUP_ROOT, 'pdf-index.json'))
    ? readJson(path.join(BACKUP_ROOT, 'pdf-index.json'))
    : [];
  const rawCourses = fs.existsSync(path.join(BACKUP_ROOT, 'raw', 'courses'))
    ? fs.readdirSync(path.join(BACKUP_ROOT, 'raw', 'courses')).filter(name => name.endsWith('.json')).map(name => readJson(path.join(BACKUP_ROOT, 'raw', 'courses', name)))
    : [];
  const rawLabs = fs.existsSync(path.join(BACKUP_ROOT, 'raw', 'labs'))
    ? fs.readdirSync(path.join(BACKUP_ROOT, 'raw', 'labs')).filter(name => name.endsWith('.json')).map(name => readJson(path.join(BACKUP_ROOT, 'raw', 'labs', name)))
    : [];
  const rawModules = fs.existsSync(path.join(BACKUP_ROOT, 'raw', 'modules'))
    ? fs.readdirSync(path.join(BACKUP_ROOT, 'raw', 'modules')).filter(name => name.endsWith('.json')).map(name => readJson(path.join(BACKUP_ROOT, 'raw', 'modules', name)))
    : [];

  const rawCourseById = new Map(rawCourses.map(course => [course.id, course]));
  const rawLabById = new Map(rawLabs.map(lab => [lab.id, lab]));
  const pdfById = new Map(pdfIndex.map(item => [item.id, item]));

  // Add local routing metadata and per-module printable/PDF links without changing the backup source.
  for (let courseIndex = 0; courseIndex < full.courses.length; courseIndex++) {
    const outputCourse = full.courses[courseIndex];
    const matchingRawCourse = rawCourses.find(item => String(item.title || '').trim() === outputCourse.title.trim());
    outputCourse._id = matchingRawCourse?.id || `course-${courseIndex + 1}`;
    outputCourse._groupColor = matchingRawCourse?.group?.color || null;
    outputCourse._groupIcon = matchingRawCourse?.group?.icon || null;
    outputCourse._slug = slugify(outputCourse.title, `course-${courseIndex + 1}`);

    for (let labIndex = 0; labIndex < outputCourse.labs.length; labIndex++) {
      const outputLab = outputCourse.labs[labIndex];
      const matchingRawLab = rawLabs.find(item => {
        const rawCourse = rawCourseById.get(item.courseId);
        return rawCourse && String(rawCourse.title || '').trim() === outputCourse.title.trim() && String(item.title || '').trim() === outputLab.title.trim();
      });
      outputLab._id = matchingRawLab?.id || `lab-${courseIndex + 1}-${labIndex + 1}`;
      outputLab._slug = slugify(outputLab.title, `lab-${labIndex + 1}`);
    }
  }

  for (const rawModule of rawModules) {
    const rawLab = rawLabById.get(rawModule.labId);
    const rawCourse = rawCourseById.get(rawLab?.courseId);
    if (!rawCourse || !rawLab) continue;
    const outputCourse = findOutputCourse(full, rawCourse);
    const outputLab = findOutputLab(outputCourse, rawLab);
    const outputModule = findOutputModule(outputLab, rawModule);
    if (!outputModule) continue;
    outputModule._id = rawModule.id;
    const pdf = pdfById.get(rawModule.id);
    outputModule._pdfUrl = pdf?.pdfPath ? '/' + pdf.pdfPath : null;
    outputModule._printableUrl = pdf?.printableHtmlPath ? '/' + pdf.printableHtmlPath : null;
    outputModule._rawSourceUrl = `${BASE_URL}/api/modules/${encodeURIComponent(rawModule.id)}`;
  }

  // Assign module ids for any modules not matched to raw snapshots.
  for (const course of full.courses) {
    for (const lab of course.labs) {
      for (let i = 0; i < lab.modules.length; i++) {
        const module = lab.modules[i];
        if (!module._id) module._id = `module-${slugify(course.title)}-${slugify(lab.title)}-${i + 1}`;
      }
    }
  }

  const replacements = mediaIndex
    .map(item => [item.url, '/' + item.localPath])
    .sort((a, b) => b[0].length - a[0].length);

  const converted = deepRewrite(full, replacements);
  converted.sourceUrl = BASE_URL + '/';
  converted.backupCreatedAt = full.exportedAt;
  converted.localBackup = {
    source: 'atom-labdocs-public-full.json',
    mediaFiles: mediaIndex.length,
    missingSourceAssets: assetErrors,
    printableModules: pdfIndex.length,
    pdfs: pdfIndex.length,
  };

  writeJson(path.join(OUT_DIR, 'data.json'), converted);

  // Local runtime assets.
  copyDir(path.join(BACKUP_ROOT, 'media'), path.join(OUT_DIR, 'media'));
  copyDir(path.join(BACKUP_ROOT, 'pdfs'), path.join(OUT_DIR, 'pdfs'));
  copyDir(path.join(BACKUP_ROOT, 'printable-modules'), path.join(OUT_DIR, 'printable-modules'));

  const theme = await downloadOriginalTheme();
  const stats = {
    courses: converted.courses.length,
    labs: converted.courses.reduce((sum, course) => sum + course.labs.length, 0),
    modules: converted.courses.reduce((sum, course) => sum + course.labs.reduce((labSum, lab) => labSum + lab.modules.length, 0), 0),
    steps: converted.courses.reduce((sum, course) => sum + course.labs.reduce((labSum, lab) => labSum + lab.modules.reduce((moduleSum, module) => moduleSum + module.steps.length, 0), 0), 0),
    localImagesAndAssets: mediaIndex.length,
    missingSourceAssets: assetErrors.length,
    pdfs: pdfIndex.length,
    ...theme,
  };
  writeJson(path.join(OUT_DIR, 'site-manifest.json'), stats);
  console.log(JSON.stringify(stats, null, 2));
}

main().catch(error => { console.error(error); process.exit(1); });
