'use strict';

const app = document.getElementById('app');
const palette = ['#0d9488', '#0284c7', '#ea580c', '#ca8a04', '#7c3aed', '#c026d3', '#e11d48', '#16a34a', '#e40014'];
const state = {
  data: null,
  query: '',
  selectedGroups: new Set(),
  courseId: null,
  labId: null,
  moduleId: null,
};

function escapeHtml(value = '') {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function escapeAttr(value = '') { return escapeHtml(value); }
function safeUrl(url = '') {
  const value = String(url || '').trim();
  if (!value) return '#';
  if (/^\s*(javascript|data\s*:\s*text\/html|vbscript):/i.test(value)) return '#';
  return value;
}

function safeColor(value, fallback = '#0d9488') {
  return typeof value === 'string' && /^#[0-9a-f]{3,8}$/i.test(value.trim()) ? value.trim() : fallback;
}

function parseJson(value) {
  if (!value) return null;
  if (typeof value !== 'string') return value;
  try { return JSON.parse(value); } catch { return null; }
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

function hash(value) {
  let result = 0;
  for (const character of String(value || '')) result = ((result << 5) - result + character.charCodeAt(0)) | 0;
  return Math.abs(result);
}

function accentFor(course) {
  if (course?._groupColor) return safeColor(course._groupColor, palette[hash(course.groupName) % palette.length]);
  if (course?.color) return safeColor(course.color, palette[hash(course.title) % palette.length]);
  return palette[hash(course?.groupName || course?.title || 'course') % palette.length];
}

function iconFor(course) { return course?.icon || course?._groupIcon || '📘'; }
function totalModules(course) { return (course.labs || []).reduce((sum, lab) => sum + (lab.modules || []).length, 0); }
function totalSteps(course) { return (course.labs || []).reduce((sum, lab) => sum + (lab.modules || []).reduce((moduleSum, module) => moduleSum + (module.steps || []).length, 0), 0); }
function moduleSlideCount(module) {
  return 1
    + (module.explanation ? 1 : 0)
    + (module.overview ? 1 : 0)
    + (module.flow && module.flow !== '[]' ? 1 : 0)
    + (module.steps || []).length
    + ((module.output || module.outputCode || module.outputImage) ? 1 : 0);
}

function findCourse(id) { return state.data?.courses.find(course => course._id === id) || null; }
function findLab(course, id) { return course?.labs.find(lab => lab._id === id) || null; }
function findModule(lab, id) { return lab?.modules.find(module => module._id === id) || null; }

function readRoute() {
  const params = new URLSearchParams(window.location.search);
  return { course: params.get('course'), lab: params.get('lab'), module: params.get('module') };
}

function syncRoute({ course = null, lab = null, module = null } = {}, replace = false) {
  const params = new URLSearchParams();
  if (course) params.set('course', course);
  if (lab) params.set('lab', lab);
  if (module) params.set('module', module);
  const query = params.toString();
  const url = query ? `${window.location.pathname}?${query}` : window.location.pathname;
  if (replace) window.history.replaceState({}, '', url); else window.history.pushState({}, '', url);
  const route = readRoute();
  state.courseId = route.course;
  state.labId = route.lab;
  state.moduleId = route.module;
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function goRoot() { syncRoute(); }
function goToCourse(courseId) { syncRoute({ course: courseId }); }
function goToLab(courseId, labId) { syncRoute({ course: courseId, lab: labId }); }
function goToModule(courseId, labId, moduleId) { syncRoute({ course: courseId, lab: labId, module: moduleId }); }

function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">
    ${items.map((item, index) => `
      ${index ? '<span class="crumb-separator">/</span>' : ''}
      ${item.onClick ? `<button type="button" class="crumb-button" data-action="${escapeAttr(item.action)}" data-id="${escapeAttr(item.id || '')}" data-lab="${escapeAttr(item.lab || '')}">${escapeHtml(item.label)}</button>` : `<span class="crumb-current">${escapeHtml(item.label)}</span>`}
    `).join('')}
  </nav>`;
}

function renderCode(code, language = 'text', title = '') {
  const lang = String(language || 'text').replace(/[^a-zA-Z0-9_+#.-]/g, '').slice(0, 40) || 'text';
  return `<div class="code-block">
    <div class="code-header">
      <span class="code-title">${escapeHtml(title || `Code · ${lang}`)}</span>
      <div class="code-actions"><span class="code-lang">${escapeHtml(lang)}</span><button type="button" class="copy-button" data-copy>Copy</button></div>
    </div>
    <pre><code class="language-${escapeAttr(lang)}">${escapeHtml(code || '')}</code></pre>
  </div>`;
}

function renderImage(url, caption = '', alt = 'Image') {
  if (!url) return '';
  return `<figure class="content-image">
    <img src="${escapeAttr(safeUrl(url))}" alt="${escapeAttr(caption || alt)}" loading="lazy" />
    ${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ''}
  </figure>`;
}

function renderStep(step, index) {
  const blocks = parseJson(step.blocks);
  const output = [];
  let renderedDescription = false;
  let renderedSnippet = false;
  let renderedImage = false;

  if (Array.isArray(blocks) && blocks.length > 0) {
    for (const block of blocks) {
      if (!block || typeof block !== 'object') continue;
      if (block.type === 'description') {
        if (block.html) output.push(`<div class="rich-text">${block.html}</div>`);
        renderedDescription = true;
      } else if (block.type === 'snippet') {
        if (block.code) output.push(renderCode(block.code, block.lang || step.codeLang || 'text', block.title || ''));
        renderedSnippet = true;
      } else if (block.type === 'image') {
        if (block.url) output.push(renderImage(block.url, block.caption || '', 'Step illustration'));
        renderedImage = true;
      } else {
        output.push(renderCode(JSON.stringify(block, null, 2), 'json'));
      }
    }
  }

  if (!renderedDescription && step.description) output.unshift(`<div class="rich-text">${step.description}</div>`);
  if (!renderedSnippet && step.code) output.push(renderCode(step.code, step.codeLang || 'text'));
  if (step.image) {
    const blocksText = JSON.stringify(blocks || '');
    if (!renderedImage || !blocksText.includes(step.image)) output.push(renderImage(step.image, step.imageCaption || '', 'Step illustration'));
  }
  if (step.imageCaption && renderedImage && !JSON.stringify(blocks || '').includes(step.imageCaption)) output.push(`<p class="image-caption">${escapeHtml(step.imageCaption)}</p>`);

  return `<article class="step-card">
    <div class="step-number">${index + 1}</div>
    <div class="step-content">
      <h4>${escapeHtml(step.title || `Step ${index + 1}`)}</h4>
      ${output.join('\n') || '<p class="muted">No additional detail.</p>'}
    </div>
  </article>`;
}

function renderFlow(flowValue) {
  const flow = parseJson(flowValue);
  if (!flow) return `<div class="rich-text"><pre>${escapeHtml(flowValue || '')}</pre></div>`;
  if (!Array.isArray(flow) || flow.length === 0) return '<p class="muted">No flow items.</p>';
  return `<div class="flow-list">
    ${flow.map((node, index) => `<div class="flow-node" style="--i:${index}">
      <span class="flow-type">${escapeHtml(node.type || 'step')}</span>
      <span class="flow-label">${escapeHtml(node.label || node.title || node.id || `Step ${index + 1}`)}</span>
    </div>${index < flow.length - 1 ? '<div class="flow-arrow" aria-hidden="true">↓</div>' : ''}`).join('')}
  </div>`;
}

function renderDownloadButtons(value) {
  const buttons = parseJson(value);
  if (!Array.isArray(buttons) || buttons.length === 0) return '';
  return `<div class="download-buttons">
    ${buttons.map(button => `<a class="button button-outline" href="${escapeAttr(safeUrl(button.url || ''))}" target="_blank" rel="noreferrer noopener" download>${escapeHtml(button.name || 'Download')}</a>`).join('')}
  </div>`;
}

function renderModule(course, lab, module) {
  const printableLinks = `<div class="module-actions">
    ${module._pdfUrl ? `<a class="button" href="${escapeAttr(module._pdfUrl)}" target="_blank" rel="noreferrer">Open PDF</a>` : ''}
    ${module._printableUrl ? `<a class="button button-outline" href="${escapeAttr(module._printableUrl)}" target="_blank" rel="noreferrer">Printable HTML</a>` : ''}
    <button class="button button-outline" type="button" data-action="print">Print / Save as PDF</button>
  </div>`;

  return `
    ${breadcrumbs([
      { label: 'Courses', action: 'root' },
      { label: course.groupName || 'Course group' },
      { label: course.title, action: 'course', id: course._id },
      { label: lab.title, action: 'lab', id: course._id, lab: lab._id },
      { label: module.title },
    ])}
    <section class="module-hero" style="--accent:${escapeAttr(accentFor(course))}">
      <div><p class="eyebrow">Module</p><h1>${escapeHtml(module.title)}</h1><p class="muted">${escapeHtml(course.title)} → ${escapeHtml(lab.title)}</p></div>
      ${printableLinks}
    </section>

    <div class="module-layout">
      <main class="module-main">
        ${module.explanation ? `<section class="content-section"><h2>Explanation</h2><div class="rich-text">${module.explanation}</div></section>` : ''}
        ${module.overview ? `<section class="content-section"><h2>Overview</h2><div class="rich-text">${module.overview}</div></section>` : ''}
        ${module.flow && module.flow !== '[]' ? `<section class="content-section"><h2>Flow</h2>${renderFlow(module.flow)}</section>` : ''}
        ${renderDownloadButtons(module.downloadButtons)}
        <section class="content-section"><h2>Procedure</h2>${(module.steps || []).length ? module.steps.map((step, index) => renderStep(step, index)).join('') : '<p class="muted">No procedure steps.</p>'}</section>
        ${(module.output || module.outputCode || module.outputImage) ? `<section class="content-section output-section"><h2>Expected output</h2>${module.output ? `<div class="rich-text">${module.output}</div>` : ''}${module.outputCode ? renderCode(module.outputCode, module.outputCodeLang || 'text', 'Expected output code') : ''}${module.outputImage ? renderImage(module.outputImage, module.outputImageCaption || '', 'Output illustration') : ''}</section>` : ''}
      </main>
    </div>`;
}

function renderLab(course, lab) {
  const externalLabel = lab.linkType === 'watch' ? 'Watch' : lab.linkType === 'download' ? 'Download' : lab.linkType === 'browse' ? 'Browse' : '';
  return `
    ${breadcrumbs([
      { label: 'Courses', action: 'root' },
      { label: course.groupName || 'Course group' },
      { label: course.title, action: 'course', id: course._id },
      { label: lab.title },
    ])}
    <section class="page-heading"><p class="eyebrow">Lab</p><h1>${escapeHtml(lab.title)}</h1>${lab.description ? `<div class="rich-text">${lab.description}</div>` : ''}<p class="muted">${(lab.modules || []).length} modules</p></section>
    ${lab.linkType && lab.linkType !== 'none' && lab.linkUrl ? `<div class="external-lab-link"><a class="button button-outline" href="${escapeAttr(safeUrl(lab.linkUrl))}" target="_blank" rel="noreferrer noopener">${escapeHtml(externalLabel || 'Open link')} <span aria-hidden="true">↗</span></a></div>` : ''}
    <div class="module-grid">
      ${(lab.modules || []).length ? lab.modules.map((module, index) => `<button type="button" class="content-card module-card" style="--accent:${escapeAttr(accentFor(course))}" data-action="module" data-id="${escapeAttr(course._id)}" data-lab="${escapeAttr(lab._id)}" data-module="${escapeAttr(module._id)}">
        <span class="card-kicker">Module ${index + 1}</span>
        <strong>${escapeHtml(module.title)}</strong>
        <span class="card-summary">${moduleSlideCount(module)} slides · ${(module.steps || []).length} procedure steps</span>
      </button>`).join('') : '<div class="empty-state"><h2>No modules</h2><p>This lab has no publicly open modules.</p></div>'}
    </div>`;
}

function renderCourse(course) {
  return `
    ${breadcrumbs([{ label: 'Courses', action: 'root' }, { label: course.groupName || 'Course group' }, { label: course.title }])}
    <section class="page-heading course-heading"><div class="course-icon" style="--accent:${escapeAttr(accentFor(course))}">${escapeHtml(iconFor(course))}</div><div><p class="eyebrow">${escapeHtml(course.groupName || 'Course')}</p><h1>${escapeHtml(course.title)}</h1>${course.description ? `<div class="rich-text">${course.description}</div>` : ''}<p class="muted">${(course.labs || []).length} labs · ${totalModules(course)} modules · ${totalSteps(course)} procedure steps</p></div></section>
    <div class="lab-grid">
      ${(course.labs || []).length ? course.labs.map((lab, index) => `<button type="button" class="content-card lab-card" style="--accent:${escapeAttr(accentFor(course))}" data-action="lab" data-id="${escapeAttr(course._id)}" data-lab="${escapeAttr(lab._id)}">
        <span class="card-kicker">Lab ${index + 1}</span><strong>${escapeHtml(lab.title)}</strong><span class="card-summary">${(lab.modules || []).length} modules</span>
        ${lab.linkType && lab.linkType !== 'none' && lab.linkUrl ? '<span class="external-pill">External resource ↗</span>' : ''}
      </button>`).join('') : '<div class="empty-state"><h2>No labs</h2><p>This course has no publicly open labs.</p></div>'}
    </div>`;
}

function filteredCourses() {
  const query = state.query.trim().toLowerCase();
  return (state.data?.courses || []).filter(course => {
    if (state.selectedGroups.size && !state.selectedGroups.has(course.groupName || 'Ungrouped')) return false;
    if (!query) return true;
    const haystack = [course.title, course.groupName, course.description, ...(course.labs || []).flatMap(lab => [lab.title, ...(lab.modules || []).map(module => module.title)])].filter(Boolean).join(' ').toLowerCase();
    return haystack.includes(query);
  });
}

function renderRoot() {
  const courses = filteredCourses();
  const groups = [...new Set((state.data?.courses || []).map(course => course.groupName || 'Ungrouped'))].sort();
  return `
    <section class="hero">
      <div class="hero-inner"><div class="hero-icon">📚</div><div><p class="hero-badge">Public Library</p><h1>Explore Lab Courses</h1><p>Interactive lab documentations, procedures, code, outputs, and printable PDFs — backed up from Atom LabDocs.</p></div></div>
    </section>
    <section class="library-controls" aria-label="Course filters">
      <label class="search-box"><span aria-hidden="true">⌕</span><input id="course-search" type="search" placeholder="Search courses, labs, modules..." value="${escapeAttr(state.query)}" autocomplete="off"></label>
      <div class="filter-row">
        ${groups.map(group => `<button type="button" class="filter-chip ${state.selectedGroups.has(group) ? 'selected' : ''}" data-action="group" data-group="${escapeAttr(group)}">${escapeHtml(group)}</button>`).join('')}
        ${state.selectedGroups.size || state.query ? '<button type="button" class="filter-chip clear" data-action="clear-filters">Clear</button>' : ''}
      </div>
      <p class="result-count">${courses.length} of ${(state.data?.courses || []).length} courses</p>
    </section>
    <div class="course-grid">
      ${courses.length ? courses.map((course, index) => `<button type="button" class="course-card" style="--accent:${escapeAttr(accentFor(course))}" data-action="course" data-id="${escapeAttr(course._id)}">
        <span class="course-card-top"><span class="course-icon">${escapeHtml(iconFor(course))}</span>${course.groupName ? `<span class="group-badge">${escapeHtml(course.groupName)}</span>` : ''}</span>
        <strong>${escapeHtml(course.title)}</strong>
        <span class="card-summary">${(course.labs || []).length} labs · ${totalModules(course)} modules</span>
        <span class="card-footer"><span>${totalSteps(course)} procedure steps</span><span aria-hidden="true">→</span></span>
      </button>`).join('') : `<div class="empty-state"><h2>No matching courses</h2><p>Try a different search or clear filters.</p><button type="button" class="button" data-action="clear-filters">Clear filters</button></div>`}
    </div>`;
}

function render() {
  if (!state.data) {
    app.innerHTML = '<div class="loading"><span class="spinner" aria-hidden="true"></span><p>Loading lab courses…</p></div>';
    return;
  }

  const course = state.courseId ? findCourse(state.courseId) : null;
  const lab = course && state.labId ? findLab(course, state.labId) : null;
  const module = lab && state.moduleId ? findModule(lab, state.moduleId) : null;

  if (module) app.innerHTML = renderModule(course, lab, module);
  else if (lab) app.innerHTML = renderLab(course, lab);
  else if (course) app.innerHTML = renderCourse(course);
  else app.innerHTML = renderRoot();

  const search = document.getElementById('course-search');
  if (search) {
    search.addEventListener('input', event => {
      state.query = event.target.value;
      render();
      const restored = document.getElementById('course-search');
      if (restored) { restored.focus(); restored.setSelectionRange(state.query.length, state.query.length); }
    });
  }
}

document.addEventListener('click', event => {
  const copyButton = event.target.closest('[data-copy]');
  if (copyButton) {
    const code = copyButton.closest('.code-block')?.querySelector('code')?.textContent || '';
    if (navigator.clipboard) navigator.clipboard.writeText(code).then(() => { copyButton.textContent = 'Copied'; setTimeout(() => { copyButton.textContent = 'Copy'; }, 1200); }).catch(() => {});
    return;
  }

  const trigger = event.target.closest('[data-action]');
  if (!trigger) return;
  const action = trigger.dataset.action;
  if (action === 'root') goRoot();
  else if (action === 'course') goToCourse(trigger.dataset.id);
  else if (action === 'lab') goToLab(trigger.dataset.id, trigger.dataset.lab);
  else if (action === 'module') goToModule(trigger.dataset.id, trigger.dataset.lab, trigger.dataset.module);
  else if (action === 'group') {
    const group = trigger.dataset.group;
    if (state.selectedGroups.has(group)) state.selectedGroups.delete(group); else state.selectedGroups.add(group);
    render();
  } else if (action === 'clear-filters') { state.selectedGroups.clear(); state.query = ''; render(); }
  else if (action === 'print') window.print();
});

window.addEventListener('popstate', () => {
  const route = readRoute();
  state.courseId = route.course;
  state.labId = route.lab;
  state.moduleId = route.module;
  render();
});

async function init() {
  render();
  const response = await fetch('/data.json');
  if (!response.ok) throw new Error(`Could not load data.json (HTTP ${response.status})`);
  state.data = await response.json();
  const route = readRoute();
  state.courseId = route.course;
  state.labId = route.lab;
  state.moduleId = route.module;
  render();
}

init().catch(error => { app.innerHTML = `<div class="empty-state"><h1>Unable to load courses</h1><p>${escapeHtml(error.message)}</p></div>`; });
