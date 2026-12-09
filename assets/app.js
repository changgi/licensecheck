/*!
 * app.js — Licensecheck 화면. 셈은 licensecheck.js, 이 파일은 입력·그리기·내보내기만 한다.
 */
import { analyze, toCsv, noticeText, AXES, MODES, VERSION, RULE_DATE } from "./licensecheck.js";
import { sample } from "../data/samples.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const EN = document.documentElement.lang === "en";
const NF = new Intl.NumberFormat(EN ? "en-US" : "ko-KR");

let state = null;
let filter = "all";
let codeFilter = "all";

const d1 = (v) => Number(v).toFixed(1);

const FAMILY = {
  ko: { permissive: "허용", public: "퍼블릭 도메인", weak: "약한 카피레프트", strong: "강한 카피레프트", network: "네트워크 카피레프트", restricted: "제한", unknown: "미확인" },
  en: { permissive: "Permissive", public: "Public domain", weak: "Weak copyleft", strong: "Strong copyleft", network: "Network copyleft", restricted: "Restricted", unknown: "Unknown" },
};

const OBLIGATION = {
  ko: {
    permissive: "저작권 고지와 라이선스 문구를 배포물에 남깁니다.",
    public: "고지 의무가 없습니다. 출처 표기는 관례입니다.",
    weak: "해당 파일·라이브러리의 수정본 공개와 고지를 확인합니다.",
    strong: "배포할 때 전체 소스를 같은 라이선스로 제공해야 하는지 확인합니다.",
    network: "서비스로 제공해도 이용자에게 소스를 제공할 의무가 있는지 확인합니다.",
    restricted: "원문의 사용 제한을 확인하고 대체 패키지를 검토합니다.",
    unknown: "라이선스를 확정하기 전에는 배포하지 않습니다.",
  },
  en: {
    permissive: "Keep the copyright notice and licence text with the distribution.",
    public: "No notice duty; attribution is customary.",
    weak: "Check the duty to publish modifications of those files or libraries, with notice.",
    strong: "Check whether the whole source must ship under the same licence.",
    network: "Check whether users of the service must be offered the source.",
    restricted: "Read the licence's use limits and consider a replacement.",
    unknown: "Do not ship until the licence is settled.",
  },
};

const T = {
  ko: {
    ready: (s) => `의존성 ${NF.format(s.stats.rows)}건 · 런타임 ${NF.format(s.stats.runtime)} · 개발 ${NF.format(s.stats.dev)} · ${MODES.find((m) => m.key === s.mode).ko} · 규칙 ${s.ruleDate}`,
    empty: "대장을 기다리는 중입니다.",
    noDoc: "판정할 대장이 없습니다.",
    badHeader: "머리글에서 패키지(또는 라이선스) 열을 찾지 못했습니다. 첫 줄에 열 이름을 적어 주세요.",
    emptyTable: "대장에 읽을 행이 없습니다.",
    scoreNote: (v) => `규칙 ${v}`,
    axesNote: (p) => `${p} / 8 신호`,
    sev: { high: "높음", med: "보통", low: "낮음" },
    noFindings: "지적한 자리가 없습니다. 남은 것은 배포물에 고지문을 붙이고 원문을 한 번 더 보는 몫입니다.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.ko }), {}),
    family: FAMILY.ko,
    obligation: OBLIGATION.ko,
    code: {
      license_unknown: { title: () => "라이선스를 알아보지 못했습니다", text: (d) => `“${d.sample || "—"}”은 알려진 SPDX 식별자가 아닙니다. 라이선스 원문을 열어 SPDX로 적으세요.` },
      license_missing: { title: () => "라이선스가 비어 있습니다", text: (d) => `${NF.format(d.n)}건입니다. 배포 전에 확정해야 합니다.` },
      license_none: { title: () => "사용 허락이 없는 표기입니다", text: (d) => `${NF.format(d.n)}건이 “${d.sample || "none"}”입니다. UNLICENSED·none은 사용 허락이 없습니다.` },
      copyleft_strong: { title: () => "강한 카피레프트가 섞였습니다", text: (d) => `${NF.format(d.n)}건(${(d.pkg || []).slice(0, 4).join(", ") || "GPL"})입니다. 설치본·소스를 넘길 때 전체 소스 제공 의무가 문제되는지 확인하세요.` },
      copyleft_network: { title: () => "네트워크 카피레프트입니다", text: (d) => `${NF.format(d.n)}건(${(d.pkg || []).slice(0, 4).join(", ") || "AGPL"})입니다. 코드를 넘기지 않고 서비스로만 제공해도 이용자에게 소스를 제공해야 하는지 확인하세요.` },
      copyleft_weak: { title: () => "약한 카피레프트입니다", text: (d) => `${NF.format(d.n)}건(${(d.pkg || []).slice(0, 4).join(", ") || "MPL·LGPL"})입니다. 해당 파일·라이브러리의 수정본 공개와 고지를 확인하세요.` },
      license_restricted: { title: () => "사용이 제한된 라이선스입니다", text: (d) => `${NF.format(d.n)}건(${(d.pkg || []).slice(0, 4).join(", ") || "SSPL"})입니다. 서비스 제공·재판매 조건을 원문에서 확인하세요.` },
      license_conflict: { title: () => "알려진 충돌이 있습니다", text: (d) => `${NF.format(d.n)}건: ${(d.pairs || []).join(", ") || "—"}. ${d.noteEn || d.note || ""}` },
      scope_missing: { title: () => "런타임인지 개발인지 모릅니다", text: (d) => `${NF.format(d.n)}건입니다. 개발 전용은 배포 의무에서 빠지므로 용도를 적어야 합니다.` },
      version_unpinned: { title: () => "버전이 고정되지 않았습니다", text: (d) => `${NF.format(d.n)}건(${d.sample || "^·latest"}). 범위·latest는 다음 설치에서 다른 코드가 됩니다.` },
      source_unpinned: { title: () => "출처가 저장소·링크입니다", text: (d) => `${NF.format(d.n)}건(${d.sample || "git"}). 레지스트리 배포본이 아니면 라이선스 확인이 어렵습니다.` },
      notice_missing: { title: () => "저작권자가 비어 있습니다", text: (d) => `${NF.format(d.n)}건(${(d.pkg || []).slice(0, 4).join(", ") || "—"}). 고지문에 넣을 저작권자 표기가 없습니다.` },
      dup_version: { title: () => "같은 패키지가 두 번 있습니다", text: (d) => `${NF.format(d.n)}건(${(d.pkg || []).slice(0, 4).join(", ") || "—"}). 런타임에 두 버전이 들어가면 의무가 겹칩니다.` },
    },
    fixLost: (v) => `−${d1(v)}점`,
    fixEmpty: "잃은 점수가 없습니다. 남은 것은 고지문을 붙이고 원문을 한 번 더 보는 몫입니다.",
    fixNote: (n) => `${NF.format(n)}건 확인`,
    next: {
      identify: "라이선스 원문을 열어 SPDX 식별자로 적습니다. 모르면 배포 전에 확정합니다.",
      missing: "비어 있는 행을 채웁니다. 라이선스가 없는 코드는 쓰지 않습니다.",
      copyleft: "카피레프트 패키지를 빼거나, 소스 제공·고지 의무를 받아들일지 정합니다.",
      conflict: "충돌하는 두 패키지 중 하나를 같은 계열로 바꾸거나 분리해 배포합니다.",
      scope: "런타임·개발을 구분해 적습니다. 개발 도구는 배포 의무에서 빠집니다.",
      pin: "버전을 정확히 고정하고, 저장소·링크 대신 레지스트리 배포본을 씁니다.",
      notice: "고지문에 넣을 저작권자 표기를 채웁니다.",
      duplicate: "같은 패키지의 두 버전을 하나로 맞춥니다.",
    },
    report: (r) => [
      `의존성 ${NF.format(r.stats.rows)}건(런타임 ${NF.format(r.stats.runtime)}·개발 ${NF.format(r.stats.dev)})의 라이선스 표기를 여덟 신호, 배포 형태 “${MODES.find((m) => m.key === r.mode).ko}”, 규칙 ${r.ruleDate}에 견주었습니다.`,
      `라이선스를 알아본 행은 ${NF.format(r.stats.known)}건, 카피레프트 의무 무게는 ${d1(r.stats.copyleftUnits)}/${NF.format(r.stats.runtime)}, 알려진 충돌은 ${NF.format(r.stats.conflicts)}쌍입니다.`,
      `저작권자·고지 정보가 있는 행은 ${NF.format(r.stats.notices - r.stats.noticeFail)}/${NF.format(r.stats.notices)}건이고, 지적은 모두 ${NF.format(r.stats.findings)}가지(높음 ${NF.format(r.stats.highCount)}·보통 ${NF.format(r.stats.medCount)}·낮음 ${NF.format(r.stats.lowCount)})입니다.`,
      `판정은 ${r.score.toFixed(1)} ${r.grade}입니다: ${AXES.map((s) => `${s.ko} ${d1(r.axes[s.key])}/${s.max}`).join(" · ")}.`,
      "이 도구는 법률 자문이 아닙니다. 라이선스 원문의 예외·특허 조항, 링크 방식, 실제 배포 경로는 대장으로 알 수 없습니다. 배포 전에 법무·계약 담당과 원문을 함께 보세요.",
    ],
    copied: "복사했습니다.",
    copyFail: "복사하지 못했습니다. 문장을 골라 직접 복사해 주세요.",
    savedMd: "Markdown을 저장했습니다.",
    savedCsv: "CSV를 저장했습니다.",
    savedNotice: "고지문 초안을 저장했습니다.",
    fileBig: "파일이 2MB를 넘습니다. 필요한 부분만 붙여넣어 주세요.",
    fileOk: (n) => `${NF.format(n)}행을 읽었습니다.`,
    fileError: "파일을 읽지 못했습니다.",
    mapNote: (a) => `${NF.format(a)}개`,
    licNote: (n) => `${NF.format(n)}종`,
    licEmpty: "조건에 맞는 라이선스가 없습니다.",
    licHint: (n) => (n ? `${NF.format(n)}종을 보여 줍니다. 계열은 배포 형태에 따라 무게가 달라지므로, 오른쪽 의무를 패키지 원문과 함께 확인하세요.` : "—"),
    band: {
      ready: "그대로 배포해도 되는 대장 — 남은 것은 고지문 부착",
      partial: "확인이 필요한 패키지가 있는 대장 — 위험한 것부터",
      poor: "배포 전에 먼저 정리할 대장 — 라이선스와 카피레프트",
    },
    headers: { licence: "라이선스", family: "계열", count: "패키지 수", duty: "배포할 때 할 일" },
    modeHint: (k) => MODES.find((m) => m.key === k).hint.ko,
  },
  en: {
    ready: (s) => `${NF.format(s.stats.rows)} dependencies · ${NF.format(s.stats.runtime)} runtime · ${NF.format(s.stats.dev)} dev · ${MODES.find((m) => m.key === s.mode).en} · rules ${s.ruleDate}`,
    empty: "Waiting for an inventory.",
    noDoc: "No inventory to judge.",
    badHeader: "No package (or licence) column was found in the header. Put the column names on the first line.",
    emptyTable: "The inventory has no readable row.",
    scoreNote: (v) => `rules ${v}`,
    axesNote: (p) => `${p} / 8 signals`,
    sev: { high: "High", med: "Medium", low: "Low" },
    noFindings: "Nothing was flagged. What remains is attaching the notices and reading the licences once more.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.en }), {}),
    family: FAMILY.en,
    obligation: OBLIGATION.en,
    code: {
      license_unknown: { title: () => "The licence is not recognised", text: (d) => `“${d.sample || "—"}” is not a known SPDX identifier. Open the licence text and write the SPDX id.` },
      license_missing: { title: () => "The licence is empty", text: (d) => `${NF.format(d.n)} rows. It must be settled before release.` },
      license_none: { title: () => "A label that grants nothing", text: (d) => `${NF.format(d.n)} rows say “${d.sample || "none"}”. UNLICENSED or none grants no permission.` },
      copyleft_strong: { title: () => "Strong copyleft is present", text: (d) => `${NF.format(d.n)} rows (${(d.pkg || []).slice(0, 4).join(", ") || "GPL"}). Check whether shipping the installer or source triggers the whole-source duty.` },
      copyleft_network: { title: () => "Network copyleft is present", text: (d) => `${NF.format(d.n)} rows (${(d.pkg || []).slice(0, 4).join(", ") || "AGPL"}). Check whether users of the service must be offered the source, even without shipping code.` },
      copyleft_weak: { title: () => "Weak copyleft is present", text: (d) => `${NF.format(d.n)} rows (${(d.pkg || []).slice(0, 4).join(", ") || "MPL·LGPL"}). Check the duty to publish modifications of those files and the notice.` },
      license_restricted: { title: () => "A restricted licence is present", text: (d) => `${NF.format(d.n)} rows (${(d.pkg || []).slice(0, 4).join(", ") || "SSPL"}). Read the terms for service use and resale.` },
      license_conflict: { title: () => "A known conflict", text: (d) => `${NF.format(d.n)} rows: ${(d.pairs || []).join(", ") || "—"}. ${d.noteEn || d.note || ""}` },
      scope_missing: { title: () => "Runtime or development is unclear", text: (d) => `${NF.format(d.n)} rows. Development-only packages leave the distribution duty, so the scope has to be written.` },
      version_unpinned: { title: () => "The version is not pinned", text: (d) => `${NF.format(d.n)} rows (${d.sample || "^·latest"}). A range or latest installs different code next time.` },
      source_unpinned: { title: () => "The source is a repository or link", text: (d) => `${NF.format(d.n)} rows (${d.sample || "git"}). Without a registry artefact the licence is hard to verify.` },
      notice_missing: { title: () => "No copyright holder", text: (d) => `${NF.format(d.n)} rows (${(d.pkg || []).slice(0, 4).join(", ") || "—"}). The notice has no holder to name.` },
      dup_version: { title: () => "The same package appears twice", text: (d) => `${NF.format(d.n)} rows (${(d.pkg || []).slice(0, 4).join(", ") || "—"}). Two runtime versions double the duties.` },
    },
    fixLost: (v) => `−${d1(v)} pts`,
    fixEmpty: "No points lost. What remains is attaching the notices and reading the licences once more.",
    fixNote: (n) => `${NF.format(n)} to check`,
    next: {
      identify: "Open the licence text and write the SPDX identifier. Settle it before release if unknown.",
      missing: "Fill the empty rows. Do not ship code with no licence.",
      copyleft: "Remove the copyleft package, or accept the source and notice duties.",
      conflict: "Move one of the conflicting packages to a compatible family, or ship them separately.",
      scope: "Write runtime or development. Development tools leave the distribution duty.",
      pin: "Pin the exact version and use a registry artefact, not a repository or link.",
      notice: "Fill the copyright line that the notice will name.",
      duplicate: "Collapse the two versions of the package into one.",
    },
    report: (r) => [
      `${NF.format(r.stats.rows)} dependencies (${NF.format(r.stats.runtime)} runtime, ${NF.format(r.stats.dev)} dev) were judged on their licence labels against eight signals, distribution mode “${MODES.find((m) => m.key === r.mode).en}”, rules ${r.ruleDate}.`,
      `${NF.format(r.stats.known)} rows carry a recognised licence, the copyleft duty weight is ${d1(r.stats.copyleftUnits)}/${NF.format(r.stats.runtime)}, and ${NF.format(r.stats.conflicts)} known conflicts were found.`,
      `${NF.format(r.stats.notices - r.stats.noticeFail)} of ${NF.format(r.stats.notices)} rows carry copyright and notice data; ${NF.format(r.stats.findings)} kinds of finding were raised (${NF.format(r.stats.highCount)} high, ${NF.format(r.stats.medCount)} medium, ${NF.format(r.stats.lowCount)} low).`,
      `The verdict is ${r.score.toFixed(1)} ${r.grade}: ${AXES.map((s) => `${s.en} ${d1(r.axes[s.key])}/${s.max}`).join(" · ")}.`,
      "This tool is not legal advice. It cannot see exceptions or patent clauses in the licence text, how the code is linked, or the actual distribution path. Read the licences with your legal or contracts team before release.",
    ],
    copied: "Copied.",
    copyFail: "Could not copy. Select the text and copy it yourself.",
    savedMd: "Markdown saved.",
    savedCsv: "CSV saved.",
    savedNotice: "Notice draft saved.",
    fileBig: "The file is over 2 MB. Paste only the part you need.",
    fileOk: (n) => `Read ${NF.format(n)} rows.`,
    fileError: "Could not read the file.",
    mapNote: (a) => `${NF.format(a)} packages`,
    licNote: (n) => `${NF.format(n)} licences`,
    licEmpty: "No licence matches the filter.",
    licHint: (n) => (n ? `${NF.format(n)} licences shown. The family weighs differently by distribution mode; read the duty beside it with the licence text.` : "—"),
    band: {
      ready: "An inventory fit to ship — what remains is attaching the notices",
      partial: "Packages to check — start with the riskiest",
      poor: "Clear this before release — licences and copyleft",
    },
    headers: { licence: "Licence", family: "Family", count: "Packages", duty: "What to do before release" },
    modeHint: (k) => MODES.find((m) => m.key === k).hint.en,
  },
};

const t = T[EN ? "en" : "ko"];
const signalName = (key) => t.axes[key] || key;

function renderEmpty() {
  for (const id of ["#score", "#grade"]) $(id).textContent = "—";
  $("#gate").textContent = t.noDoc;
  $("#gate").dataset.pass = "0";
  for (const id of ["#c-high", "#c-med", "#c-low", "#k-rows"]) $(id).textContent = "0";
  for (const id of ["#k-avg", "#k-worst", "#k-flagged"]) $(id).textContent = "—";
  for (const id of ["#axis-bars", "#findings", "#row-chart", "#fix-cards", "#fix-list", "#report-body"]) $(id).innerHTML = "";
  $("#lic-table tbody").innerHTML = "";
  $("#map-note").textContent = "—";
  $("#lic-note").textContent = "—";
  $("#lic-hint").textContent = "—";
}

function run() {
  state = analyze($("#doc-text").value, { mode: $("#mode-select").value });
  render();
}

function render() {
  const r = state;
  if (!r || r.ok === false) {
    if (r && r.error === "header") $("#input-status").textContent = t.badHeader;
    else if (r && r.error === "empty") $("#input-status").textContent = t.emptyTable;
    renderEmpty();
    return;
  }
  $("#input-status").textContent = t.ready(r);
  $("#mode-hint").textContent = t.modeHint(r.mode);
  $("#score").textContent = r.score.toFixed(1);
  $("#grade").textContent = r.grade;
  $("#grade").dataset.grade = r.grade;
  $("#score-note").textContent = t.scoreNote(r.ruleDate);
  const full = AXES.filter((s) => r.axes[s.key] >= s.max * 0.9).length;
  $("#axes-note").textContent = t.axesNote(full);
  $("#gate").textContent = t.band[r.band];
  $("#gate").dataset.pass = r.band === "ready" ? "1" : "0";
  $("#c-high").textContent = String(r.stats.highCount);
  $("#c-med").textContent = String(r.stats.medCount);
  $("#c-low").textContent = String(r.stats.lowCount);

  renderAxes(r);
  renderFindings(r);
  renderRowChart(r);
  renderLicTable(r);
  renderFixes(r);
  renderReport(r);
}

function renderAxes(r) {
  const box = $("#axis-bars");
  box.innerHTML = "";
  for (const s of AXES) {
    const v = r.axes[s.key];
    const row = document.createElement("div");
    row.className = "axis";
    row.dataset.on = v >= s.max * 0.9 ? "1" : "0";
    const name = document.createElement("span");
    name.className = "axis__name";
    name.textContent = signalName(s.key);
    const track = document.createElement("span");
    track.className = "axis__track";
    const fill = document.createElement("i");
    fill.style.width = `${Math.max(0, Math.min(100, (v / s.max) * 100))}%`;
    track.appendChild(fill);
    const val = document.createElement("span");
    val.className = "axis__val";
    val.textContent = `${v.toFixed(1)} / ${s.max}`;
    row.append(name, track, val);
    box.appendChild(row);
  }
}

function findingText(f) {
  const c = t.code[f.code] || { title: () => f.code, text: () => "" };
  const data = { ...f.data, n: f.rows.length || f.data.n || 0 };
  return { title: c.title(data), text: c.text(data) };
}

function renderFindings(r) {
  const box = $("#findings");
  box.innerHTML = "";
  const list = r.findings.filter((f) => filter === "all" || f.severity === filter);
  if (!list.length) {
    const li = document.createElement("li");
    li.className = "finding--empty";
    li.textContent = t.noFindings;
    box.appendChild(li);
    return;
  }
  for (const f of list) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.dataset.sev = f.severity;
    const badge = document.createElement("span");
    badge.className = "sev";
    badge.dataset.sev = f.severity;
    badge.textContent = t.sev[f.severity];
    const body = document.createElement("div");
    body.className = "finding__body";
    const head = document.createElement("div");
    head.className = "finding__head";
    const h = document.createElement("b");
    h.className = "finding__title";
    h.textContent = title;
    head.appendChild(h);
    if (f.rows.length) {
      const where = document.createElement("span");
      where.className = "finding__line";
      where.textContent = EN
        ? `row ${f.rows.slice(0, 8).join(", ")}${f.rows.length > 8 ? ` +${f.rows.length - 8}` : ""}`
        : `행 ${f.rows.slice(0, 8).join(", ")}${f.rows.length > 8 ? ` 외 ${f.rows.length - 8}` : ""}`;
      head.appendChild(where);
    }
    const p = document.createElement("p");
    p.className = "finding__text";
    p.textContent = text;
    body.append(head, p);
    li.append(badge, body);
    box.appendChild(li);
  }
}

function renderRowChart(r) {
  const box = $("#row-chart");
  box.innerHTML = "";
  $("#map-note").textContent = t.mapNote(r.stats.rows);
  for (const row of r.rowScore) {
    const el = document.createElement("div");
    el.className = "srow";
    el.dataset.status = row.score >= 90 ? "ok" : row.score >= 80 ? "watch" : "tight";
    el.title = `${row.i}. ${row.pkg} ${row.version} — ${row.licence}`;
    const name = document.createElement("span");
    name.className = "srow__name";
    name.textContent = String(row.i).padStart(2, "0");
    const track = document.createElement("span");
    track.className = "srow__track";
    const fill = document.createElement("i");
    fill.style.width = `${Math.max(0, Math.min(100, row.score))}%`;
    track.appendChild(fill);
    const mark = document.createElement("b");
    mark.className = "srow__cap";
    mark.style.left = "80%";
    track.appendChild(mark);
    const val = document.createElement("span");
    val.className = "srow__val";
    val.textContent = d1(row.score);
    el.append(name, track, val);
    box.appendChild(el);
  }
  $("#k-rows").textContent = NF.format(r.stats.rows);
  $("#k-avg").textContent = d1(r.stats.avgRow);
  const worst = r.stats.worst;
  $("#k-worst").textContent = worst ? d1(worst.score) : "—";
  $("#k-worst").title = worst ? `${worst.i}. ${worst.pkg}` : "";
  $("#k-flagged").textContent = NF.format(r.rowScore.filter((x) => x.score < 80).length);
}

function familyGroup(fam) {
  if (fam === "permissive" || fam === "public") return "permissive";
  if (fam === "unknown") return "unknown";
  return "copyleft";
}

function renderLicTable(r) {
  const tb = $("#lic-table tbody");
  tb.innerHTML = "";
  const rows = r.licTable.filter((x) => codeFilter === "all" || familyGroup(x.family) === codeFilter);
  $("#lic-note").textContent = t.licNote(rows.length);
  $("#lic-hint").textContent = t.licHint(rows.length);
  if (!rows.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = t.licEmpty;
    tr.appendChild(td);
    tb.appendChild(tr);
    return;
  }
  for (const x of rows) {
    const cells = [
      [x.id || (EN ? "no licence" : "미기재"), x.family === "unknown" ? "bad" : ""],
      [t.family[x.family] || x.family, familyGroup(x.family) === "copyleft" ? "bad" : ""],
      [NF.format(x.count), ""],
      [t.obligation[x.family] || "—", ""],
    ];
    const tr = document.createElement("tr");
    for (const [text, cls] of cells) {
      const td = document.createElement("td");
      td.textContent = String(text);
      if (cls) td.dataset.k = cls;
      tr.appendChild(td);
    }
    tb.appendChild(tr);
  }
}

function renderFixes(r) {
  const box = $("#fix-cards");
  box.innerHTML = "";
  const ranked = AXES.map((s) => ({ s, lost: Math.round((s.max - r.axes[s.key]) * 10) / 10 })).sort((x, y) => y.lost - x.lost);
  const top = ranked.filter((x) => x.lost > 0.05).slice(0, 3);
  if (!top.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = t.fixEmpty;
    box.appendChild(p);
  }
  top.forEach(({ s, lost }, i) => {
    const card = document.createElement("article");
    card.className = "fixcard";
    const num = document.createElement("span");
    num.className = "fixcard__num";
    num.textContent = String(i + 1).padStart(2, "0");
    const h = document.createElement("h3");
    h.textContent = signalName(s.key);
    const lostEl = document.createElement("span");
    lostEl.className = "fixcard__lost";
    lostEl.textContent = t.fixLost(lost);
    const next = document.createElement("p");
    next.className = "fixcard__next";
    next.textContent = t.next[s.key];
    card.append(num, h, lostEl, next);
    box.appendChild(card);
  });

  const ol = $("#fix-list");
  ol.innerHTML = "";
  for (const f of r.findings.slice(0, 12)) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.textContent = `${title} — ${text}`;
    ol.appendChild(li);
  }
  $("#fix-note").textContent = t.fixNote(r.findings.length);
}

function renderReport(r) {
  const ol = $("#report-body");
  ol.innerHTML = "";
  for (const line of t.report(r)) {
    const li = document.createElement("li");
    li.textContent = line;
    ol.appendChild(li);
  }
}

function reportText() {
  if (!state || state.ok === false) return "";
  return t.report(state).map((l, i) => `${i + 1}. ${l}`).join("\n");
}

function download(name, text, type) {
  const blob = new Blob([text], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function copyText(text, statusEl) {
  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = t.copied;
  } catch (e) {
    statusEl.textContent = t.copyFail;
  }
}

function useSample(kind, focus = true) {
  $("#doc-text").value = sample(kind, EN ? "en" : "ko");
  run();
  if (focus) $("#doc-text").focus({ preventScroll: true });
}

function wire() {
  $("#run-btn").addEventListener("click", run);
  $("#clear-btn").addEventListener("click", () => {
    $("#doc-text").value = "";
    state = null;
    renderEmpty();
    $("#input-status").textContent = t.empty;
    $("#doc-text").focus();
  });
  $("#sample-bad").addEventListener("click", () => useSample("bad"));
  $("#sample-bad-2").addEventListener("click", () => useSample("bad"));
  $("#sample-clean").addEventListener("click", () => useSample("clean"));
  $("#mode-select").addEventListener("change", run);

  $("#file-input").addEventListener("change", async (e) => {
    const file = (e.target.files || [])[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      $("#input-status").textContent = t.fileBig;
      return;
    }
    try {
      const text = await file.text();
      $("#doc-text").value = text;
      $("#input-status").textContent = t.fileOk(text.split(/\r?\n/).filter((l) => l.trim()).length - 1);
      run();
    } catch (err) {
      $("#input-status").textContent = t.fileError;
    }
  });

  $$(".seg").forEach((b) => {
    b.addEventListener("click", () => {
      filter = b.dataset.sev;
      $$(".seg").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (state && state.ok !== false) renderFindings(state);
    });
  });

  $$(".seg2[data-code]").forEach((b) => {
    b.addEventListener("click", () => {
      codeFilter = b.dataset.code;
      $$(".seg2[data-code]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (state && state.ok !== false) renderLicTable(state);
    });
  });

  $("#copy-report").addEventListener("click", () => copyText(reportText(), $("#report-status")));
  $("#export-md").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    const md = `# ${EN ? "Dependency licence verdict — Licensecheck" : "의존성 라이선스 판정 — Licensecheck"}\n\n` + t.report(state).map((l) => `- ${l}`).join("\n") + "\n";
    download("licensecheck-report.md", md, "text/markdown;charset=utf-8");
    $("#report-status").textContent = t.savedMd;
  });
  $("#export-csv").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    download("licensecheck-packages.csv", toCsv(state, EN ? "en" : "ko"), "text/csv;charset=utf-8");
    $("#report-status").textContent = t.savedCsv;
  });
  $("#export-notice").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    download("THIRD-PARTY-NOTICES.txt", noticeText(state, EN ? "en" : "ko"), "text/plain;charset=utf-8");
    $("#report-status").textContent = t.savedNotice;
  });
  $("#print-report").addEventListener("click", () => window.print());
}

wire();
useSample("bad", false);
