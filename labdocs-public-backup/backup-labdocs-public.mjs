import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const BASE_URL = 'https://labdocs.atomapps.space';
const SOURCE_URL = BASE_URL + '/';
const OUT_DIR = path.dirname(fileURLToPath(import.meta.url));
const EXPORTED_AT = new Date().toISOString();

function sha256(input) {
  return crypto.createHash('sha256').update(input).digest('hex');
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, { asBinary = false, attempts = 3 } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': 'labdocs-public-backup/1.0 (+read-only backup)' },
        redirect: 'follow',
      });
      if (!response.ok) {
        const body = asBinary ? '' : (await response.text()).slice(0, 500);
        const error = new Error(`HTTP ${response.status} ${response.statusText} for ${url}${body ? `: ${body}` : ''}`);
        error.status = response.status;
        throw error;
      }
      if (asBinary) {
        return {
          buffer: Buffer.from(await response.arrayBuffer()),
          contentType: response.headers.get('content-type') || '',
          finalUrl: response.url || url,
        };
      }
      return await response.json();
    } catch (error) {
      lastError = error;
      const status = error?.status;
      const retryable = !status || status === 429 || status >= 500;
      if (!retryable || attempt === attempts) throw error;
      await sleep(500 * attempt);
    }
  }
  throw lastError;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeJson(file, value) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n', 'utf8');
}

function writeText(file, value) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, value, 'utf8');
}

function slugify(value, fallback = 'untitled') {
  const slug = String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return slug || fallback;
}

function safeBase(value) {
  return String(value || 'asset')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '_')
    .replace(/^[._-]+|[._-]+$/g, '')
    .slice(0, 80) || 'asset';
}

function numberOr(value, fallback) {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function stringOrNull(value) {
  return typeof value === 'string' ? value : null;
}

function bool(value) {
  return value === true;
}

function parseMaybeJson(value) {
  if (value == null || value === '') return null;
  if (typeof value !== 'string') return value;
  try { return JSON.parse(value); } catch { return null; }
}

function sorted(items, fallback = 0) {
  return [...(items || [])].sort((a, b) => {
    const ao = numberOr(a?.order, fallback);
    const bo = numberOr(b?.order, fallback);
    return ao - bo || String(a?.title || a?.name || '').localeCompare(String(b?.title || b?.name || ''));
  });
}

function addReference(map, url, source) {
  if (typeof url !== 'string' || !/^https?:\/\//i.test(url.trim())) return;
  const cleanUrl = url.trim();
  if (!map.has(cleanUrl)) map.set(cleanUrl, new Set());
  map.get(cleanUrl).add(source);
}

function extractImageUrlsFromHtml(html, references, source) {
  if (typeof html !== 'string' || !html) return;
  for (const match of html.matchAll(/<img\b[^>]*?\bsrc=["']([^"']+)["'][^>]*>/gi)) {
    addReference(references, match[1], source + ':html-img');
  }
  for (const match of html.matchAll(/<img\b[^>]*?\bsrc=([^\s>]+)[^>]*>/gi)) {
    addReference(references, match[1].replace(/^["']|["']$/g, ''), source + ':html-img');
  }
}

function walkImageBlocks(value, references, source) {
  if (!value) return;
  if (Array.isArray(value)) {
    for (const item of value) walkImageBlocks(item, references, source);
    return;
  }
  if (typeof value !== 'object') return;
  if (value.type === 'image' || value.type === 'imageBlock') {
    addReference(references, value.url || value.src || value.image, source + ':image-block');
  }
  // Capture image URLs inside richly nested image payloads, without treating arbitrary hyperlinks as media.
  if (value.type === 'image' && value.fileId) addReference(references, value.url, source + ':image-block');
  for (const child of Object.values(value)) walkImageBlocks(child, references, source);
}

function inferExtension(contentType, originalName = '') {
  const existing = path.extname(originalName || '').toLowerCase();
  if (existing && existing.length <= 12) return existing;
  const type = String(contentType || '').split(';')[0].trim().toLowerCase();
  const map = {
    'image/png': '.png',
    'image/jpeg': '.jpg',
    'image/jpg': '.jpg',
    'image/gif': '.gif',
    'image/webp': '.webp',
    'image/svg+xml': '.svg',
    'image/avif': '.avif',
    'image/bmp': '.bmp',
    'image/x-icon': '.ico',
    'application/pdf': '.pdf',
    'application/json': '.json',
    'application/zip': '.zip',
    'application/octet-stream': '.bin',
    'text/html': '.html',
    'text/plain': '.txt',
    'text/csv': '.csv',
    'text/markdown': '.md',
    'audio/mpeg': '.mp3',
    'video/mp4': '.mp4',
  };
  return map[type] || '.bin';
}

function originalAssetName(url) {
  try {
    const pathname = new URL(url).pathname;
    return decodeURIComponent(pathname.split('/').filter(Boolean).pop() || 'asset');
  } catch {
    return 'asset';
  }
}

function assetLocalName(url, contentType = '') {
  const original = originalAssetName(url);
  const ext = inferExtension(contentType, original);
  const stem = original.slice(0, Math.max(0, original.length - path.extname(original).length));
  return `${sha256(url).slice(0, 12)}-${safeBase(stem || 'asset')}${ext}`;
}

function fence(code, language = '') {
  const text = String(code ?? '');
  const runs = [...text.matchAll(/`+/g)].map(match => match[0].length);
  const ticks = '`'.repeat(Math.max(3, ...(runs.length ? runs : [0]).map(run => run + 1)));
  const lang = String(language || '').replace(/[^a-zA-Z0-9_+#.-]/g, '').slice(0, 40);
  return `${ticks}${lang}\n${text}\n${ticks}`;
}

function renderBlocks(step) {
  const blocks = parseMaybeJson(step.blocks);
  const output = [];
  let renderedDescription = false;
  let renderedSnippet = false;
  let renderedImage = false;

  if (Array.isArray(blocks) && blocks.length > 0) {
    for (const block of blocks) {
      if (!block || typeof block !== 'object') continue;
      if (block.type === 'description') {
        if (block.html) output.push(block.html);
        renderedDescription = true;
      } else if (block.type === 'snippet') {
        if (block.code) output.push(fence(block.code, block.lang || step.codeLang || 'text'));
        renderedSnippet = true;
      } else if (block.type === 'image') {
        if (block.url) {
          output.push(`![${block.caption || ''}](${block.url})`);
          if (block.caption) output.push(`*${block.caption}*`);
        }
        renderedImage = true;
      } else {
        output.push(fence(JSON.stringify(block, null, 2), 'json'));
      }
    }
  }

  if (!renderedDescription && step.description) output.unshift(step.description);
  if (!renderedSnippet && step.code) output.push(fence(step.code, step.codeLang || 'text'));
  if (!renderedImage && step.image) {
    output.push(`![${step.imageCaption || ''}](${step.image})`);
    if (step.imageCaption) output.push(`*${step.imageCaption}*`);
  } else if (step.image && renderedImage) {
    // Preserve a separate legacy image if rich blocks did not already include this URL.
    const blocksText = JSON.stringify(blocks || '');
    if (!blocksText.includes(step.image)) output.push(`![${step.imageCaption || ''}](${step.image})`);
  }
  return output.filter(Boolean).join('\n\n');
}

function renderCourseMarkdown(course, group, sourceUrl) {
  const lines = [];
  lines.push(`# ${course.title || 'Untitled course'}`);
  lines.push('');
  lines.push(`- Source: ${SOURCE_URL}`);
  lines.push(`- Publicly open backup: hidden=${course.hidden}; locked=${course.locked}`);
  if (group?.name) lines.push(`- Group: ${group.name}`);
  if (course.icon) lines.push(`- Icon: ${course.icon}`);
  if (course.color) lines.push(`- Color: ${course.color}`);
  if (course.description) lines.push('', course.description);
  lines.push('');

  for (const lab of course.labs || []) {
    lines.push(`## Lab: ${lab.title || 'Untitled lab'}`);
    lines.push('');
    if (lab.description) lines.push(lab.description, '');
    if (lab.linkType && lab.linkType !== 'none' && lab.linkUrl) {
      lines.push(`- Lab link (${lab.linkType}): ${lab.linkUrl}`);
      lines.push('');
    }

    for (const module of lab.modules || []) {
      lines.push(`### Module: ${module.title || 'Untitled module'}`);
      lines.push('');
      if (module.explanationHidden !== true && module.explanation) lines.push('#### Explanation', '', module.explanation, '');
      if (module.overview) lines.push('#### Overview', '', module.overview, '');
      if (module.flowHidden !== true && module.flow) {
        lines.push('#### Flow', '');
        const parsedFlow = parseMaybeJson(module.flow);
        lines.push(parsedFlow ? fence(JSON.stringify(parsedFlow, null, 2), 'json') : module.flow, '');
      }

      const downloadButtons = parseMaybeJson(module.downloadButtons);
      if (Array.isArray(downloadButtons) && downloadButtons.length > 0) {
        lines.push('#### Download buttons', '');
        for (const button of downloadButtons) {
          if (button?.url) lines.push(`- [${button.name || 'Download'}](${button.url})`);
        }
        lines.push('');
      }

      lines.push('#### Procedure', '');
      if (!module.steps || module.steps.length === 0) lines.push('_No procedure steps._', '');
      for (let i = 0; i < (module.steps || []).length; i++) {
        const step = module.steps[i];
        lines.push(`##### ${i + 1}. ${step.title || 'Untitled step'}`, '');
        const rendered = renderBlocks(step);
        if (rendered) lines.push(rendered, '');
      }

      if (module.outputHidden !== true && (module.output || module.outputCode || module.outputImage)) {
        lines.push('#### Expected output', '');
        if (module.output) lines.push(module.output, '');
        if (module.outputCode) lines.push(fence(module.outputCode, module.outputCodeLang || 'text'), '');
        if (module.outputImage) {
          lines.push(`![${module.outputImageCaption || ''}](${module.outputImage})`, '');
          if (module.outputImageCaption) lines.push(`*${module.outputImageCaption}*`, '');
        }
      }
    }
  }
  return lines.join('\n').replace(/\n{4,}/g, '\n\n\n').trimEnd() + '\n';
}

function convertStep(step, index) {
  return {
    title: typeof step?.title === 'string' ? step.title.trim() : '',
    description: stringOrNull(step?.description),
    code: stringOrNull(step?.code),
    codeLang: stringOrNull(step?.codeLang),
    snippets: stringOrNull(step?.snippets),
    blocks: stringOrNull(step?.blocks),
    image: stringOrNull(step?.image),
    imageFileId: stringOrNull(step?.imageFileId),
    imageCaption: stringOrNull(step?.imageCaption),
    order: numberOr(step?.order, index),
  };
}

function convertModule(module, index) {
  return {
    title: typeof module?.title === 'string' ? module.title.trim() : '',
    explanation: stringOrNull(module?.explanation),
    overview: stringOrNull(module?.overview),
    flow: stringOrNull(module?.flow),
    output: stringOrNull(module?.output),
    outputCode: stringOrNull(module?.outputCode),
    outputCodeLang: stringOrNull(module?.outputCodeLang),
    outputImage: stringOrNull(module?.outputImage),
    outputImageFileId: stringOrNull(module?.outputImageFileId),
    outputImageCaption: stringOrNull(module?.outputImageCaption),
    order: numberOr(module?.order, index),
    hidden: bool(module?.hidden),
    locked: bool(module?.locked),
    flowHidden: bool(module?.flowHidden),
    outputHidden: bool(module?.outputHidden),
    explanationHidden: bool(module?.explanationHidden),
    downloadButtons: stringOrNull(module?.downloadButtons),
    steps: sorted(module?.steps || [], index).map((step, stepIndex) => convertStep(step, stepIndex)),
  };
}

function convertLab(lab, index) {
  return {
    title: typeof lab?.title === 'string' ? lab.title.trim() : '',
    description: stringOrNull(lab?.description),
    order: numberOr(lab?.order, index),
    hidden: bool(lab?.hidden),
    locked: bool(lab?.locked),
    linkType: typeof lab?.linkType === 'string' ? lab.linkType : 'none',
    linkUrl: stringOrNull(lab?.linkUrl),
    modules: sorted(lab?.modules || [], index).map((module, moduleIndex) => convertModule(module, moduleIndex)),
  };
}

function convertCourse(course, index, groupName) {
  return {
    title: typeof course?.title === 'string' ? course.title.trim() : '',
    description: stringOrNull(course?.description),
    icon: stringOrNull(course?.icon),
    color: stringOrNull(course?.color),
    order: numberOr(course?.order, index),
    hidden: bool(course?.hidden),
    locked: bool(course?.locked),
    groupName: groupName || null,
    labs: sorted(course?.labs || [], index).map((lab, labIndex) => convertLab(lab, labIndex)),
  };
}

function convertGroup(group, index) {
  return {
    name: typeof group?.name === 'string' ? group.name.trim() : '',
    description: stringOrNull(group?.description),
    icon: stringOrNull(group?.icon),
    color: stringOrNull(group?.color),
    order: numberOr(group?.order, index),
  };
}

function collectReferences(course, references, courseTitle) {
  const courseSlug = slugify(course.title, 'course');
  for (const lab of course.labs || []) {
    const labSlug = slugify(lab.title, 'lab');
    for (const module of lab.modules || []) {
      const moduleSlug = slugify(module.title, 'module');
      const sourceBase = `${courseSlug}/${labSlug}/${moduleSlug}`;
      extractImageUrlsFromHtml(module.explanation, references, sourceBase + ':explanation');
      extractImageUrlsFromHtml(module.overview, references, sourceBase + ':overview');
      extractImageUrlsFromHtml(module.output, references, sourceBase + ':output');
      addReference(references, module.outputImage, sourceBase + ':outputImage');
      const downloadButtons = parseMaybeJson(module.downloadButtons);
      if (Array.isArray(downloadButtons)) {
        for (const button of downloadButtons) addReference(references, button?.url, sourceBase + ':downloadButtons');
      }
      for (let i = 0; i < (module.steps || []).length; i++) {
        const step = module.steps[i];
        const stepSource = `${sourceBase}:step-${i + 1}`;
        extractImageUrlsFromHtml(step.description, references, stepSource + ':description');
        addReference(references, step.image, stepSource + ':image');
        const blocks = parseMaybeJson(step.blocks);
        walkImageBlocks(blocks, references, stepSource);
        if (Array.isArray(blocks)) {
          for (const block of blocks) extractImageUrlsFromHtml(block?.html, references, stepSource + ':block-html');
        }
      }
    }
  }
}

async function main() {
  console.log(`Backing up publicly open courses from ${BASE_URL}`);
  console.log(`Output: ${OUT_DIR}`);

  for (const dir of ['raw/courses', 'raw/labs', 'raw/modules', 'courses', 'media']) ensureDir(path.join(OUT_DIR, dir));

  const allCourses = await fetchWithRetry(BASE_URL + '/api/courses');
  const courseGroups = await fetchWithRetry(BASE_URL + '/api/course-groups').catch(() => []);
  if (!Array.isArray(allCourses)) throw new Error('Unexpected /api/courses response');

  const publiclyOpenCourses = allCourses
    .filter(course => course && course.hidden === false && course.locked === false)
    .sort((a, b) => numberOr(a.order, 0) - numberOr(b.order, 0) || String(a.title || '').localeCompare(String(b.title || '')));
  const excludedCourses = allCourses
    .filter(course => !(course && course.hidden === false && course.locked === false))
    .map(course => ({
      id: course?.id,
      title: course?.title,
      hidden: course?.hidden,
      locked: course?.locked,
      groupId: course?.groupId,
      group: course?.group?.name || null,
      order: course?.order,
      reason: course?.hidden ? 'hidden from public view' : course?.locked ? 'visible in public but locked from opening' : 'not publicly open',
    }));

  const rawCourses = [];
  const rawLabs = [];
  const rawModules = [];
  const exportedCourses = [];
  const references = new Map();
  const groupsById = new Map((Array.isArray(courseGroups) ? courseGroups : []).map(group => [group.id, group]));

  for (let courseIndex = 0; courseIndex < publiclyOpenCourses.length; courseIndex++) {
    const listedCourse = publiclyOpenCourses[courseIndex];
    const courseFull = await fetchWithRetry(`${BASE_URL}/api/courses/${encodeURIComponent(listedCourse.id)}`);
    rawCourses.push(courseFull);

    const groupId = courseFull.groupId || listedCourse.groupId || courseFull.group?.id || listedCourse.group?.id || null;
    const group = (groupId && groupsById.get(groupId)) || courseFull.group || listedCourse.group || null;
    const groupName = group?.name || null;

    const includedLabs = [];
    const listedLabs = sorted(courseFull.labs || [], courseIndex);
    for (let labIndex = 0; labIndex < listedLabs.length; labIndex++) {
      const listedLab = listedLabs[labIndex];
      if (listedLab.hidden !== false || listedLab.locked !== false) continue;

      const labFull = await fetchWithRetry(`${BASE_URL}/api/labs/${encodeURIComponent(listedLab.id)}`);
      rawLabs.push(labFull);

      const includedModules = [];
      const listedModules = sorted(labFull.modules || [], labIndex);
      for (let moduleIndex = 0; moduleIndex < listedModules.length; moduleIndex++) {
        const listedModule = listedModules[moduleIndex];
        if (listedModule.hidden !== false || listedModule.locked !== false) continue;
        const moduleFull = await fetchWithRetry(`${BASE_URL}/api/modules/${encodeURIComponent(listedModule.id)}`);
        rawModules.push(moduleFull);
        includedModules.push(moduleFull);
      }

      includedLabs.push({
        ...listedLab,
        ...labFull,
        modules: includedModules,
        _count: { ...(listedLab._count || {}), ...(labFull._count || {}), modules: includedModules.length },
      });
    }

    const rawCourseConvertedInput = { ...courseFull, labs: includedLabs };
    const convertedCourse = convertCourse(rawCourseConvertedInput, courseIndex, groupName);
    // We only include publicly open items, so normalize these fields in the importable copy.
    convertedCourse.hidden = false;
    convertedCourse.locked = false;
    for (const lab of convertedCourse.labs) {
      lab.hidden = false;
      lab.locked = false;
      for (const module of lab.modules) {
        module.hidden = false;
        module.locked = false;
      }
    }
    exportedCourses.push(convertedCourse);
    collectReferences(convertedCourse, references, convertedCourse.title);
  }

  writeJson(path.join(OUT_DIR, 'raw', 'courses-list.json'), publiclyOpenCourses);
  writeJson(path.join(OUT_DIR, 'raw', 'course-groups.json'), [...groupsById.values()].filter(group => group.name));
  // Save raw per-entity snapshots after filtering. Course snapshots retain original API fields returned by the server.
  for (const course of rawCourses) writeJson(path.join(OUT_DIR, 'raw', 'courses', `${course.id}.json`), course);
  for (const lab of rawLabs) writeJson(path.join(OUT_DIR, 'raw', 'labs', `${lab.id}.json`), lab);
  for (const module of rawModules) writeJson(path.join(OUT_DIR, 'raw', 'modules', `${module.id}.json`), module);

  const usedGroups = [];
  const usedGroupNames = new Set();
  for (const course of exportedCourses) {
    if (!course.groupName || usedGroupNames.has(course.groupName)) continue;
    usedGroupNames.add(course.groupName);
    const source = [...groupsById.values()].find(group => group.name === course.groupName) || {};
    usedGroups.push(convertGroup(source, usedGroups.length));
    // Fill fields not returned by the groups API from the course's embedded group object if available.
    const originalCourse = rawCourses.find(item => item.group?.name === course.groupName)?.group || {};
    const target = usedGroups[usedGroups.length - 1];
    target.name = course.groupName;
    target.description = stringOrNull(source.description ?? originalCourse.description);
    target.icon = stringOrNull(source.icon ?? originalCourse.icon);
    target.color = stringOrNull(source.color ?? originalCourse.color);
    target.order = numberOr(source.order ?? originalCourse.order, target.order);
  }

  // Filter raw group output to groups actually referenced by the backed-up courses.
  writeJson(path.join(OUT_DIR, 'raw', 'course-groups.json'), usedGroups.map(({ description, ...rest }) => ({ ...rest, description })));

  const fullExport = {
    version: 2,
    source: 'atom-labdocs',
    exportedAt: EXPORTED_AT,
    type: 'full',
    courseGroups: usedGroups,
    courses: exportedCourses,
  };
  writeJson(path.join(OUT_DIR, 'atom-labdocs-public-full.json'), fullExport);

  // Per-course JSON + Markdown for convenient inspection and partial restores.
  const usedSlugs = new Set();
  for (let i = 0; i < exportedCourses.length; i++) {
    const course = exportedCourses[i];
    let slug = slugify(course.title, `course-${i + 1}`);
    if (usedSlugs.has(slug)) slug = `${slug}-${i + 1}`;
    usedSlugs.add(slug);
    const groupName = course.groupName;
    const group = usedGroups.find(item => item.name === groupName) || null;
    const perCourseExport = {
      version: 2,
      source: 'atom-labdocs',
      exportedAt: EXPORTED_AT,
      type: 'course',
      course,
      group,
    };
    writeJson(path.join(OUT_DIR, 'courses', `${slug}.json`), perCourseExport);
    writeText(path.join(OUT_DIR, 'courses', `${slug}.md`), renderCourseMarkdown(course, group, SOURCE_URL));
  }

  // Download referenced public assets. Original URLs in the JSON remain unchanged; media-index maps them to local mirrors.
  const mediaDir = path.join(OUT_DIR, 'media');
  const mediaIndex = [];
  const assetErrors = [];
  for (const [url, sourceSet] of [...references.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    const sources = [...sourceSet].sort();
    try {
      const downloaded = await fetchWithRetry(url, { asBinary: true, attempts: 2 });
      const localName = assetLocalName(url, downloaded.contentType);
      const localRelativePath = `media/${localName}`;
      const localAbsolutePath = path.join(OUT_DIR, localRelativePath);
      fs.writeFileSync(localAbsolutePath, downloaded.buffer);
      mediaIndex.push({
        url,
        finalUrl: downloaded.finalUrl,
        localPath: localRelativePath,
        sources,
        bytes: downloaded.buffer.length,
        sha256: sha256(downloaded.buffer),
        contentType: downloaded.contentType,
      });
    } catch (error) {
      const failure = { url, sources, error: error?.message || String(error) };
      assetErrors.push(failure);
    }
  }
  writeJson(path.join(OUT_DIR, 'media-index.json'), mediaIndex);
  writeJson(path.join(OUT_DIR, 'asset-errors.json'), assetErrors);

  const counts = {
    coursesInSource: allCourses.length,
    coursesIncluded: exportedCourses.length,
    coursesExcluded: excludedCourses.length,
    courseGroupsIncluded: usedGroups.length,
    labsIncluded: exportedCourses.reduce((sum, course) => sum + course.labs.length, 0),
    modulesIncluded: exportedCourses.reduce((sum, course) => sum + course.labs.reduce((labSum, lab) => labSum + lab.modules.length, 0), 0),
    stepsIncluded: exportedCourses.reduce((sum, course) => sum + course.labs.reduce((labSum, lab) => labSum + lab.modules.reduce((moduleSum, module) => moduleSum + module.steps.length, 0), 0), 0),
    mediaReferencesFound: references.size,
    mediaFilesDownloaded: mediaIndex.length,
    mediaDownloadsFailed: assetErrors.length,
    rawCourseSnapshots: rawCourses.length,
    rawLabSnapshots: rawLabs.length,
    rawModuleSnapshots: rawModules.length,
  };

  const includedCourses = exportedCourses.map(course => ({
    title: course.title,
    groupName: course.groupName,
    order: course.order,
    hidden: course.hidden,
    locked: course.locked,
    labs: course.labs.length,
    modules: course.labs.reduce((sum, lab) => sum + lab.modules.length, 0),
    steps: course.labs.reduce((sum, lab) => sum + lab.modules.reduce((moduleSum, module) => moduleSum + module.steps.length, 0), 0),
  }));

  const manifest = {
    sourceUrl: SOURCE_URL,
    backupCreatedAt: EXPORTED_AT,
    scope: {
      description: 'Only courses returned by public GET /api/courses with hidden === false and locked === false.',
      courseFilter: { hidden: false, locked: false },
      labFilter: { hidden: false, locked: false },
      moduleFilter: { hidden: false, locked: false },
      included: ['course/lab/module metadata', 'procedure steps', 'rich text HTML', 'code snippets', 'images', 'download buttons', 'flows', 'outputs', 'raw API JSON', 'rendered Markdown', 'referenced public media'],
      excluded: ['hidden courses/labs/modules', 'locked courses/labs/modules', 'admin-only data', 'user/session data', 'database internals', 'hidden or locked content', 'unreferenced remote files'],
    },
    counts,
    includedCourses,
    excludedCourses,
    apiEndpointsUsed: [
      'GET /api/courses',
      'GET /api/courses/:id',
      'GET /api/labs/:id',
      'GET /api/modules/:id',
      'GET /api/course-groups',
      'GET referenced public media URLs',
    ],
    adminExportNote: 'GET /api/export/all was not used; it returned HTTP 401 Unauthorized without admin authentication.',
  };
  writeJson(path.join(OUT_DIR, 'manifest.json'), manifest);

  const readme = `# Atom LabDocs public-course backup

Created: ${EXPORTED_AT}

Source: ${SOURCE_URL}

## Scope

This backup contains only courses publicly listed by \`GET /api/courses\` with \`hidden === false\` and \`locked === false\`. Within those courses, only labs and modules also marked not hidden and not locked are included. Hidden courses, locked courses, locked or hidden labs/modules, admin-only content, user data, and unreferenced remote files are not included. Locked courses in Atom LabDocs can be visible in the public list but cannot be opened.

No admin credentials were used. The admin-wide \`GET /api/export/all\` endpoint returned HTTP 401 Unauthorized.

## Contents

- \`atom-labdocs-public-full.json\` — importable-style Atom LabDocs \`version: 2\`, \`source: "atom-labdocs"\`, \`type: "full"\` export containing only publicly open content. Original remote URLs are preserved. Local downloaded media mirrors are listed in \`media-index.json\`; URLs inside course JSON are not rewritten.
- \`courses/<course>.json\` — per-course Atom LabDocs \`type: "course"\` exports.
- \`courses/<course>.md\` — readable Markdown renderings. Rich HTML, code, images, flows, outputs, snippets, and raw structured fields are preserved in JSON; Markdown rendering is for convenience.
- \`raw/courses-list.json\`, \`raw/course-groups.json\` — public listing metadata for included items.
- \`raw/courses/<id>.json\` — original \`GET /api/courses/:id\` responses for included courses.
- \`raw/labs/<id>.json\` — original \`GET /api/labs/:id\` responses for included labs.
- \`raw/modules/<id>.json\` — original \`GET /api/modules/:id\` responses for included modules and procedure steps.
- \`media/\` — downloaded referenced public images/assets. Filenames are content-source URL hashes plus sanitized original names.
- \`media-index.json\` — original URL, local path, source references, byte count, SHA-256, content type, final URL.
- \`asset-errors.json\` — referenced assets that could not be downloaded. Course content itself remains backed up; original URLs remain in JSON.
- \`manifest.json\` — counts, included/excluded courses, scope, and verification-relevant metadata.
- \`verification.json\` — checks performed on this backup.
- \`backup-labdocs-public.mjs\` — the read-only backup script used.

## Counts

- Courses included: ${counts.coursesIncluded} of ${counts.coursesInSource}
- Courses excluded: ${counts.coursesExcluded}
- Course groups included: ${counts.courseGroupsIncluded}
- Labs included: ${counts.labsIncluded}
- Modules included: ${counts.modulesIncluded}
- Procedure steps included: ${counts.stepsIncluded}
- Media files downloaded: ${counts.mediaFilesDownloaded} of ${counts.mediaReferencesFound}
- Media downloads failed: ${counts.mediaDownloadsFailed}

## Restore

Review first. In an Atom LabDocs instance, use Admin → Import / Export Content → Import All (or Import → select all) with \`atom-labdocs-public-full.json\`, if that instance supports the shown version 2 full-export schema. This backup was not restored to any live instance. Original remote images remain referenced; local mirrors in \`media/\` can be re-uploaded separately if original URLs disappear.

## Public-only limitation

A complete disaster-recovery backup of hidden/locked courses, database rows, admin settings, course groups with no open courses, uploads not referenced by open content, authentication, analytics, logs, generated PDFs, external linked pages, or server-side code requires admin access and is not included here.
`;
  writeText(path.join(OUT_DIR, 'README.md'), readme);

  // Verification: independently re-read outputs, check counts, schema essentials, raw snapshots, and local checksums.
  const checks = [];
  function check(name, condition, details = undefined) {
    checks.push({ name, ok: Boolean(condition), ...(details === undefined ? {} : { details }) });
  }

  const reReadFull = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'atom-labdocs-public-full.json'), 'utf8'));
  const reReadManifest = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'manifest.json'), 'utf8'));
  const reReadMedia = JSON.parse(fs.readFileSync(path.join(OUT_DIR, 'media-index.json'), 'utf8'));
  const reCounts = {
    courses: reReadFull.courses.length,
    labs: reReadFull.courses.reduce((sum, course) => sum + course.labs.length, 0),
    modules: reReadFull.courses.reduce((sum, course) => sum + course.labs.reduce((labSum, lab) => labSum + lab.modules.length, 0), 0),
    steps: reReadFull.courses.reduce((sum, course) => sum + course.labs.reduce((labSum, lab) => labSum + lab.modules.reduce((moduleSum, module) => moduleSum + module.steps.length, 0), 0), 0),
  };

  check('export version is 2', reReadFull.version === 2, reReadFull.version);
  check('export source is atom-labdocs', reReadFull.source === 'atom-labdocs', reReadFull.source);
  check('export type is full', reReadFull.type === 'full', reReadFull.type);
  check('exportedAt is an ISO timestamp', typeof reReadFull.exportedAt === 'string' && !Number.isNaN(Date.parse(reReadFull.exportedAt)), reReadFull.exportedAt);
  check('course count matches manifest', reCounts.courses === reReadManifest.counts.coursesIncluded, reCounts);
  check('lab count matches manifest', reCounts.labs === reReadManifest.counts.labsIncluded, reCounts);
  check('module count matches manifest', reCounts.modules === reReadManifest.counts.modulesIncluded, reCounts);
  check('step count matches manifest', reCounts.steps === reReadManifest.counts.stepsIncluded, reCounts);
  check('all included courses are public/open', reReadFull.courses.every(course => course.hidden === false && course.locked === false));
  check('all included labs are public/open', reReadFull.courses.every(course => course.labs.every(lab => lab.hidden === false && lab.locked === false)));
  check('all included modules are public/open', reReadFull.courses.every(course => course.labs.every(lab => lab.modules.every(module => module.hidden === false && module.locked === false))));
  check('all course titles are non-empty', reReadFull.courses.every(course => typeof course.title === 'string' && course.title.trim().length > 0));
  check('all lab titles are non-empty', reReadFull.courses.every(course => course.labs.every(lab => typeof lab.title === 'string' && lab.title.trim().length > 0)));
  check('all module titles are non-empty', reReadFull.courses.every(course => course.labs.every(lab => lab.modules.every(module => typeof module.title === 'string' && module.title.trim().length > 0))));
  check('all step titles are strings', reReadFull.courses.every(course => course.labs.every(lab => lab.modules.every(module => module.steps.every(step => typeof step.title === 'string')))));
  check('raw course snapshots match included courses', rawCourses.length === reCounts.courses);
  check('raw lab snapshots match included labs', rawLabs.length === reCounts.labs);
  check('raw module snapshots match included modules', rawModules.length === reCounts.modules);
  check('per-course Markdown count matches', fs.readdirSync(path.join(OUT_DIR, 'courses')).filter(name => name.endsWith('.md')).length === reCounts.courses);
  check('per-course JSON count matches', fs.readdirSync(path.join(OUT_DIR, 'courses')).filter(name => name.endsWith('.json')).length === reCounts.courses);
  check('source course count matches', reReadManifest.counts.coursesInSource === allCourses.length);

  let localMediaChecked = 0;
  let localMediaChecksumFailures = 0;
  for (const item of reReadMedia) {
    const file = path.join(OUT_DIR, item.localPath);
    if (!fs.existsSync(file)) {
      localMediaChecksumFailures++;
      continue;
    }
    const buffer = fs.readFileSync(file);
    const digest = sha256(buffer);
    localMediaChecked++;
    if (digest !== item.sha256 || buffer.length !== item.bytes) localMediaChecksumFailures++;
  }
  check('downloaded media files exist and checksums match', localMediaChecksumFailures === 0, { localMediaChecked, localMediaChecksumFailures });
  check('media count matches manifest', reReadMedia.length === reReadManifest.counts.mediaFilesDownloaded);
  check('asset error count matches manifest', assetErrors.length === reReadManifest.counts.mediaDownloadsFailed);
  check('all referenced public assets are downloadable', assetErrors.length === 0, assetErrors);

  const verification = {
    checkedAt: new Date().toISOString(),
    ok: checks.every(check => check.ok),
    checks,
    reCounts,
    localMediaChecked,
    localMediaChecksumFailures,
  };
  writeJson(path.join(OUT_DIR, 'verification.json'), verification);

  console.log(JSON.stringify({ counts, excludedCourses: excludedCourses.length, verificationOk: verification.ok, failedChecks: checks.filter(check => !check.ok), assetErrors }, null, 2));
}

main().catch(error => {
  console.error(error?.stack || error);
  process.exit(1);
});
