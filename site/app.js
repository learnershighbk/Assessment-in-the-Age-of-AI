// ============================================================
// KDI School AI-Era Assessment Guide — app logic
// Works from file:// — no fetch, no external dependencies.
// ============================================================

let LANG = "ko";
let currentPage = "home";
const wizardAnswers = { size: null, subject: null, format: null, artifacts: [], stance: null, capacity: null };

const $ = (sel) => document.querySelector(sel);
const t = (obj) => (obj && typeof obj === "object" && (obj.ko || obj.en)) ? (obj[LANG] || obj.ko) : obj;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ---------------- navigation ----------------
function go(page) {
  currentPage = page;
  document.querySelectorAll("section.page").forEach(s => s.classList.toggle("visible", s.id === "page-" + page));
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("active", b.dataset.page === page));
  window.scrollTo({ top: 0 });
}

function setLang(lang) {
  LANG = lang;
  document.documentElement.lang = lang === "ko" ? "ko" : "en";
  document.querySelectorAll(".lang-toggle button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  renderAll();
}

// ---------------- renderers ----------------
function renderHeader() {
  $(".brand").innerHTML = `${esc(t(DATA.ui.siteTitle))}<small>${esc(t(DATA.ui.siteSubtitle))}</small>`;
  const nav = $("nav");
  nav.innerHTML = "";
  Object.entries(DATA.ui.nav).forEach(([key, label]) => {
    const b = document.createElement("button");
    b.dataset.page = key;
    b.textContent = t(label);
    b.className = key === currentPage ? "active" : "";
    b.onclick = () => go(key);
    nav.appendChild(b);
  });
}

function aiasScaleHTML(vertical) {
  const u = DATA.ui;
  return `
    <div class="aias-scale${vertical ? " vertical" : ""}">
      ${DATA.levels.map(l => `
        <div class="aias-step">
          <div class="aias-marker"><span class="aias-dot">${l.id}</span></div>
          <div class="aias-body">
            <div class="aias-head">
              <h4>${esc(t(l.name))}</h4>
              <span class="badge lane${l.lane}">${esc(t(u.laneShort[l.lane]))}</span>
            </div>
            <p>${esc(t(l.desc))}</p>
          </div>
        </div>`).join("")}
    </div>`;
}

function renderHome() {
  const u = DATA.ui;
  const featuredCases = u.featuredCases.map(id => DATA.cases.find(c => c.id === id)).filter(Boolean);
  $("#page-home").innerHTML = `
    <div class="hero">
      <h1>${esc(t(u.homeTitle))}</h1>
      <p>${esc(t(u.homeDesc))}</p>
      <div class="hero-actions">
        <button class="btn-primary" onclick="go('cases')">${esc(t(u.homeCasesCta))}</button>
        <button class="btn-ghost" onclick="go('types')">${esc(t(u.homeTypesCta))}</button>
      </div>
    </div>

    <h2 class="section-title">${esc(t(u.insightsTitle))}</h2>
    <div class="grid cols-2-fixed">
      ${u.insights.map(i => `<div class="card insight-card"><h3>${esc(t(i.t))}</h3><p>${esc(t(i.d))}</p></div>`).join("")}
    </div>

    <h2>${esc(t(u.featuredCasesTitle))}</h2>
    <p class="page-desc">${esc(t(u.featuredCasesDesc))}</p>
    <div class="grid cols-3">
      ${featuredCases.map(c => `<div class="card featured-case"><span class="badge country">${esc(t(c.country))}</span><h3>${esc(t(c.name))}</h3><p class="tagline">${esc(t(c.tag))}</p><p>${esc(t(c.posture))}</p></div>`).join("")}
    </div>
    <button class="btn-outline" onclick="go('cases')">${esc(t(u.featuredCaseCta))}</button>

    <h2>${esc(t(u.frameworkTitle))}</h2>
    <p class="page-desc">${esc(t(u.frameworkDesc))}</p>

    <h3 class="fw-sub">${esc(t(u.fw1Title))}</h3>
    <p class="page-desc">${esc(t(u.fw1Desc))}</p>
    <div class="lanes">
      <div class="lane-card l1"><h3>${esc(t(u.lane1))}</h3><p>${esc(t(u.lane1Desc))}</p></div>
      <div class="lane-card l2"><h3>${esc(t(u.lane2))}</h3><p>${esc(t(u.lane2Desc))}</p></div>
    </div>
    <a class="case-link" href="https://www.sydney.edu.au/news-opinion/news/2024/11/27/university-of-sydney-ai-assessment-policy.html" target="_blank" rel="noopener">${esc(t(u.sourceLabel))} ↗</a>

    <h3 class="fw-sub">${esc(t(u.fw2Title))}</h3>
    <p class="page-desc">${esc(t(u.aiasDesc))}</p>
    ${aiasScaleHTML(true)}
    <a class="case-link" href="https://aiassessmentscale.com/" target="_blank" rel="noopener">${esc(t(u.sourceLabel))} ↗</a>

    <h2>${esc(t(u.nextTitle))}</h2>
    <div class="grid cols-3 next-steps">
      ${u.nextSteps.map((step, index) => `<div class="card next-step"><h3>${esc(t(step.title))}</h3><p>${esc(t(step.desc))}</p>${index === 1 ? `<button class="text-button" onclick="go('types')">${esc(t(u.nextTypesCta))} →</button>` : ""}${index === 2 ? `<button class="text-button" onclick="go('wizard')">${esc(t(u.nextWizardCta))} →</button>` : ""}</div>`).join("")}
    </div>`;
}

// ---------------- wizard ----------------
function renderWizard() {
  const u = DATA.ui, w = DATA.wizard;
  $("#page-wizard").innerHTML = `
    <div class="hero compact">
      <h1>${esc(t(u.heroTitle))}</h1>
      <p>${esc(t(u.heroDesc))}</p>
    </div>
    <p class="page-desc">${esc(t(u.wizardDesc))}</p>
    ${w.questions.map((q, i) => `
      <div class="wizard-q" data-q="${q.id}">
        <h3><span class="qnum">Q${i + 1}.</span>${esc(t(q.q))}</h3>
        <div class="opts">
          ${q.opts.map(o => {
            const sel = q.multi ? wizardAnswers[q.id].includes(o.v) : wizardAnswers[q.id] === o.v;
            return `<button class="opt ${sel ? "selected" : ""}" onclick="pick('${q.id}','${o.v}',${q.multi})">${esc(t(o.t))}</button>`;
          }).join("")}
        </div>
      </div>`).join("")}
    <div class="wizard-actions">
      <button class="btn-submit" onclick="showResults()">${esc(t(u.wizardSubmit))}</button>
      <button class="btn-reset" onclick="resetWizard()">${esc(t(u.wizardReset))}</button>
      <span class="wizard-warn" id="wizard-warn"></span>
    </div>
    <div id="wizard-results"></div>`;
}

function pick(qid, val, multi) {
  if (multi) {
    const arr = wizardAnswers[qid];
    const idx = arr.indexOf(val);
    if (idx >= 0) arr.splice(idx, 1); else arr.push(val);
  } else {
    wizardAnswers[qid] = val;
  }
  renderWizard();
  // keep results hidden after a change so stale advice isn't shown
}

function resetWizard() {
  wizardAnswers.size = wizardAnswers.subject = wizardAnswers.format = wizardAnswers.stance = wizardAnswers.capacity = null;
  wizardAnswers.artifacts = [];
  renderWizard();
}

function scoreMethods(artifact) {
  const w = DATA.wizard;
  const scores = {};
  Object.entries(w.affinity[artifact]).forEach(([m, s]) => { scores[m] = s; });
  ["size", "subject", "format", "stance", "capacity"].forEach(k => {
    const mods = (w.modifiers[k] || {})[wizardAnswers[k]] || {};
    Object.entries(mods).forEach(([m, d]) => {
      if (scores[m] !== undefined) scores[m] += d;
    });
  });
  return Object.entries(scores)
    .filter(([, s]) => s > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([m]) => DATA.methods.find(x => x.id === m));
}

function showResults() {
  const u = DATA.ui, w = DATA.wizard;
  const incomplete = !wizardAnswers.size || !wizardAnswers.subject || !wizardAnswers.format ||
    wizardAnswers.artifacts.length === 0 || !wizardAnswers.stance || !wizardAnswers.capacity;
  if (incomplete) {
    $("#wizard-warn").textContent = t(u.wizardIncomplete);
    return;
  }
  $("#wizard-warn").textContent = "";

  const groups = wizardAnswers.artifacts.map(a => {
    const recs = scoreMethods(a);
    return `
      <div class="artifact-group">
        <h3>${esc(t(u.resultsFor))}: ${esc(t(w.artifactNames[a]))}</h3>
        <div class="grid cols-3">
          ${recs.map(m => `
            <div class="card rec-card">
              <div class="rec-head">
                <strong>${esc(t(m.name))}</strong>
                <span class="badge lane${m.lane}">${m.lane === 1 ? "Lane 1" : "Lane 2"}</span>
                <span class="badge burden-${m.burden}">${esc(t(u.burden))}: ${esc(t(u.burdenLevels[m.burden]))}</span>
              </div>
              <div class="why">${esc(t(w.reasons[m.id]))}</div>
              <div class="rec-links">
                <span class="text-link" onclick="go('types');openMethod('${m.id}')">${esc(t(u.seeDetail))}</span>
                <span class="text-link" onclick="go('templates')">${esc(t(u.seeTemplate))}</span>
              </div>
            </div>`).join("")}
        </div>
      </div>`;
  }).join("");

  $("#wizard-results").innerHTML = `
    <h2>${esc(t(u.resultsTitle))}</h2>
    <div class="level-note">
      <div class="label">${esc(t(u.levelSuggest))}</div>
      <p style="margin-top:6px">${esc(t(w.levelSuggestion[wizardAnswers.stance]))}</p>
    </div>
    <div class="result-note">${esc(t(u.gatewayNote))}</div>
    ${groups}`;
  $("#wizard-results").scrollIntoView({ behavior: "smooth", block: "start" });
}

// ---------------- types ----------------
function renderTypes() {
  const u = DATA.ui;
  $("#page-types").innerHTML = `
    <h1>${esc(t(u.nav.types))}</h1>
    <h2>${esc(t(u.aiasTitle))}</h2>
    <p class="page-desc">${esc(t(u.aiasDesc))}</p>
    ${aiasScaleHTML()}

    <h2>${esc(t(u.typesTitle))}</h2>
    <p class="page-desc">${esc(t(u.typesDesc))}</p>
    <div id="method-detail"></div>
    <div class="grid cols-3">
      ${DATA.methods.map(m => `
        <div class="card clickable" onclick="openMethod('${m.id}')">
          <div class="rec-head" style="margin-bottom:8px">
            <span class="badge lane${m.lane}">${m.lane === 1 ? "Lane 1" : "Lane 2"}</span>
            <span class="badge burden-${m.burden}">${esc(t(u.burden))}: ${esc(t(u.burdenLevels[m.burden]))}</span>
          </div>
          <h3>${esc(t(m.name))}</h3>
          <p>${esc(t(m.short))}</p>
        </div>`).join("")}
    </div>`;
}

function openMethod(id) {
  const m = DATA.methods.find(x => x.id === id);
  if (!m) return;
  const u = DATA.ui;
  const box = $("#method-detail");
  box.innerHTML = `
    <div class="detail-box">
      <button class="detail-close" onclick="document.querySelector('#method-detail').innerHTML=''">×</button>
      <h3>${esc(t(m.name))}</h3>
      <div class="rec-head">
        <span class="badge lane${m.lane}">${m.lane === 1 ? "Lane 1" : "Lane 2"}</span>
        <span class="badge level">${esc(t(u.aiasLabel))}: ${m.levels.map(l => "L" + l).join(", ")}</span>
        <span class="badge burden-${m.burden}">${esc(t(u.burden))}: ${esc(t(u.burdenLevels[m.burden]))}</span>
      </div>
      <p style="margin-top:12px">${esc(t(m.desc))}</p>
      <dl>
        <dt>${esc(t(u.suitedFor))}</dt><dd>${esc(t(m.fit))}</dd>
        <dt>${esc(t(u.pros))}</dt><dd>${esc(t(m.pros))}</dd>
        <dt>${esc(t(u.cautions))}</dt><dd>${esc(t(m.cautions))}</dd>
        <dt>${esc(t(u.examples))}</dt><dd>${esc(t(m.examples))}</dd>
      </dl>
    </div>`;
  box.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ---------------- cases ----------------
function renderCases() {
  const u = DATA.ui;
  $("#page-cases").innerHTML = `
    <h1>${esc(t(u.casesTitle))}</h1>
    <p class="page-desc">${esc(t(u.casesDesc))}</p>
    <div class="grid cols-2">
      ${DATA.cases.map(c => `
        <div class="card">
          <div class="case-head">
            <h3>${esc(t(c.name))}</h3>
            <span class="badge country">${esc(t(c.country))}</span>
          </div>
          <div class="tagline">${esc(t(c.tag))}</div>
          <div class="case-meta">
            <b>${esc(t(u.policyLevelLabel))}:</b> ${esc(t(c.policyLevel))}<br>
            <b>${esc(t(u.defaultLabel))}:</b> ${esc(t(c.posture))}
          </div>
          <ul class="case-points">
            ${t(c.points).map(p => `<li>${esc(p)}</li>`).join("")}
          </ul>
          <a class="case-link" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(t(u.sourceLabel))} ↗</a>
        </div>`).join("")}
    </div>`;
}

// ---------------- templates + checklist ----------------
function renderTemplates() {
  const u = DATA.ui;
  $("#page-templates").innerHTML = `
    <h1>${esc(t(u.templatesTitle))}</h1>
    <p class="page-desc">${esc(t(u.templatesDesc))}</p>
    ${DATA.templates.map((tp, i) => `
      <div class="card tpl-card">
        <h3><span class="badge level">Level ${tp.level}</span> &nbsp;${esc(t(tp.title))}</h3>
        <div class="tpl-langs">
          <div class="tpl-block">
            <span class="tpl-lang-label">한국어</span>
            <button class="copy-btn" onclick="copyText(this, ${i}, 'ko')">${esc(t(u.copyBtn))}</button>
            <p>${esc(tp.ko)}</p>
          </div>
          <div class="tpl-block">
            <span class="tpl-lang-label">ENGLISH</span>
            <button class="copy-btn" onclick="copyText(this, ${i}, 'en')">${esc(t(u.copyBtn))}</button>
            <p>${esc(tp.en)}</p>
          </div>
        </div>
      </div>`).join("")}

    <h2>${esc(t(u.checklistTitle))}</h2>
    <div class="card">
      ${DATA.checklist.map(ph => `
        <div class="check-phase">
          <h3>${esc(t(ph.phase))}</h3>
          ${t(ph.items).map(item => `
            <label class="check-item"><input type="checkbox"><span>${esc(item)}</span></label>`).join("")}
        </div>`).join("")}
    </div>`;
}

function copyText(btn, idx, lang) {
  const text = DATA.templates[idx][lang];
  const done = () => {
    const orig = t(DATA.ui.copyBtn);
    btn.textContent = t(DATA.ui.copied);
    setTimeout(() => { btn.textContent = orig; }, 1600);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
  document.body.removeChild(ta);
}

// ---------------- faq + resources ----------------
function renderFaq() {
  const u = DATA.ui;
  const resources = DATA.cases.map(c => `<li><span class="badge country">${esc(t(c.country))}</span> ${esc(t(c.name))} — <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.url)}</a></li>`).join("");
  $("#page-faq").innerHTML = `
    <h1>${esc(t(u.faqTitle))}</h1>
    <div style="margin-top:20px">
      ${DATA.faq.map(f => `
        <details class="faq-item">
          <summary>${esc(t(f.q))}</summary>
          <div class="faq-a">${esc(t(f.a))}</div>
        </details>`).join("")}
    </div>
    <h2>${esc(t(u.resourcesTitle))}</h2>
    <p class="page-desc">${esc(t(u.resourcesDesc))}</p>
    <div class="card"><ul class="res-list">
      ${resources}
      <li><span class="badge country">AIAS</span> AI Assessment Scale — <a href="https://aiassessmentscale.com/" target="_blank" rel="noopener">https://aiassessmentscale.com/</a></li>
    </ul></div>`;
}

function renderFooter() {
  $("footer .foot-inner").textContent = t(DATA.ui.disclaimer);
}

// ---------------- boot ----------------
function renderAll() {
  renderHeader();
  renderHome();
  renderWizard();
  renderTypes();
  renderCases();
  renderTemplates();
  renderFaq();
  renderFooter();
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-toggle button").forEach(b => {
    b.onclick = () => setLang(b.dataset.lang);
  });
  renderAll();
  go("home");
});
