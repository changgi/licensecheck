/*!
 * licensecheck.js — 의존성 대장의 라이선스 의무 판정 셈.
 *
 * 이 파일은 법률 자문이 아니라 점검 도구다. 판정은 대장에 적힌 라이선스 표기를
 * SPDX 식별자로 읽어 계열(허용·약한 카피레프트·강한 카피레프트·네트워크 카피레프트)로
 * 나누고, 배포 형태에 따라 확인이 필요한 지점을 세는 방식이다.
 */

export const VERSION = "1.0.0";
export const RULE_DATE = "2026-12-09";

export const AXES = [
  { key: "identify", ko: "식별자 인식", en: "Identifier", max: 15 },
  { key: "missing", ko: "라이선스 누락", en: "Missing licence", max: 15 },
  { key: "copyleft", ko: "카피레프트 노출", en: "Copyleft exposure", max: 20 },
  { key: "conflict", ko: "알려진 충돌", en: "Known conflicts", max: 10 },
  { key: "scope", ko: "용도 구분", en: "Scope", max: 10 },
  { key: "pin", ko: "버전·출처 고정", en: "Pinned version", max: 10 },
  { key: "notice", ko: "저작권자·고지", en: "Notice data", max: 10 },
  { key: "duplicate", ko: "중복·버전 분열", en: "Duplicates", max: 10 },
];

export const MODES = [
  { key: "install", ko: "설치형 배포", en: "Distributed build", hint: { ko: "다른 기관·사용자에게 설치본이나 소스를 넘깁니다.", en: "You hand an installer or the source to other institutions or users." } },
  { key: "online", ko: "온라인 서비스", en: "Online service", hint: { ko: "코드를 넘기지 않고 웹 서비스로만 운영합니다.", en: "You run it as a web service and do not hand over the code." } },
  { key: "internal", ko: "사내 전용", en: "Internal only", hint: { ko: "기관 안에서만 쓰고 밖에 내보내지 않습니다.", en: "Used inside the institution and not released outside." } },
];

/* SPDX 식별자와 흔한 표기 */
export const LICENSES = {
  "MIT": { family: "permissive", notice: true },
  "ISC": { family: "permissive", notice: true },
  "0BSD": { family: "permissive", notice: false },
  "BSD-2-Clause": { family: "permissive", notice: true },
  "BSD-3-Clause": { family: "permissive", notice: true },
  "Apache-2.0": { family: "permissive", notice: true, patent: true },
  "Unlicense": { family: "public", notice: false },
  "CC0-1.0": { family: "public", notice: false },
  "CC-BY-4.0": { family: "permissive", notice: true },
  "Zlib": { family: "permissive", notice: true },
  "Python-2.0": { family: "permissive", notice: true },
  "MPL-2.0": { family: "weak", notice: true },
  "EPL-2.0": { family: "weak", notice: true },
  "LGPL-2.1-only": { family: "weak", notice: true },
  "LGPL-2.1-or-later": { family: "weak", notice: true },
  "LGPL-3.0-only": { family: "weak", notice: true },
  "LGPL-3.0-or-later": { family: "weak", notice: true },
  "GPL-2.0-only": { family: "strong", notice: true },
  "GPL-2.0-or-later": { family: "strong", notice: true },
  "GPL-3.0-only": { family: "strong", notice: true },
  "GPL-3.0-or-later": { family: "strong", notice: true },
  "AGPL-3.0-only": { family: "network", notice: true },
  "AGPL-3.0-or-later": { family: "network", notice: true },
  "SSPL-1.0": { family: "restricted", notice: true },
  "BUSL-1.1": { family: "restricted", notice: true },
};

export const ALIASES = {
  "mit license": "MIT",
  "expat": "MIT",
  "apache 2.0": "Apache-2.0",
  "apache-2": "Apache-2.0",
  "apache license 2.0": "Apache-2.0",
  "apache license, version 2.0": "Apache-2.0",
  "apache2": "Apache-2.0",
  "bsd": "BSD-3-Clause",
  "bsd 3-clause": "BSD-3-Clause",
  "bsd-3": "BSD-3-Clause",
  "new bsd": "BSD-3-Clause",
  "bsd 2-clause": "BSD-2-Clause",
  "bsd-2": "BSD-2-Clause",
  "mpl 2.0": "MPL-2.0",
  "mozilla public license 2.0": "MPL-2.0",
  "lgpl-2.1": "LGPL-2.1-only",
  "lgpl-3.0": "LGPL-3.0-only",
  "gpl-2.0": "GPL-2.0-only",
  "gpl-3.0": "GPL-3.0-only",
  "gplv2": "GPL-2.0-only",
  "gplv3": "GPL-3.0-only",
  "agpl-3.0": "AGPL-3.0-only",
  "agplv3": "AGPL-3.0-only",
  "sspl": "SSPL-1.0",
  "public domain": "Unlicense",
  "cc0": "CC0-1.0",
};

const NONE_WORDS = new Set(["", "none", "n/a", "na", "unlicensed", "no license", "unknown", "미정", "없음", "-"]);

export const CONFLICTS = [
  { a: "GPL-2.0-only", b: "Apache-2.0", ko: "GPL-2.0은 Apache-2.0의 특허·고지 조건과 함께 쓸 수 없는 것으로 알려져 있습니다.", en: "GPL-2.0 is known to be incompatible with Apache-2.0's patent and notice terms." },
  { a: "GPL-2.0-only", b: "GPL-3.0-only", ko: "GPL-2.0과 GPL-3.0은 한 제품에서 함께 배포할 수 없습니다.", en: "GPL-2.0 and GPL-3.0 cannot be distributed together in one product." },
  { a: "GPL-2.0-only", b: "EPL-2.0", ko: "GPL-2.0과 EPL-2.0은 함께 배포할 수 없는 것으로 알려져 있습니다.", en: "GPL-2.0 and EPL-2.0 are known to be incompatible." },
];

const COLS = {
  pkg: ["패키지", "패키지명", "모듈", "이름", "package", "pkg", "name"],
  version: ["버전", "version", "ver"],
  license: ["라이선스", "license", "licence", "lic"],
  scope: ["용도", "범위", "구분", "scope", "type", "dev"],
  holder: ["저작권자", "권리자", "copyright", "holder", "author"],
  source: ["출처", "저장소", "registry", "source", "from"],
};

const norm = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim();

function splitLines(text) {
  return String(text || "").replace(/\r\n?/g, "\n").split("\n").filter((l) => l.trim() !== "");
}

function detectDelim(line) {
  const tabs = (line.match(/\t/g) || []).length;
  const commas = (line.match(/,/g) || []).length;
  return tabs > commas ? "\t" : ",";
}

export function parseCsvLine(line, delim) {
  const out = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === delim) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out.map((v) => v.trim());
}

function mapHeader(header) {
  const map = {};
  const used = new Set();
  for (const [field, aliases] of Object.entries(COLS)) {
    const idx = header.findIndex((h, i) => !used.has(i) && aliases.includes(norm(h).toLowerCase()));
    if (idx >= 0) { map[field] = idx; used.add(idx); }
  }
  return map;
}

export function parseTable(text) {
  const lines = splitLines(text);
  if (!lines.length) return { ok: false, error: "empty" };
  const delim = detectDelim(lines[0]);
  const header = parseCsvLine(lines[0], delim);
  const map = mapHeader(header);
  if (map.pkg === undefined && map.license === undefined) return { ok: false, error: "header" };
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cells = parseCsvLine(lines[i], delim);
    if (cells.every((c) => c === "")) continue;
    const pick = (k) => (map[k] === undefined ? "" : norm(cells[map[k]]));
    rows.push({
      i: rows.length + 1,
      line: i + 1,
      pkg: pick("pkg"),
      version: pick("version"),
      licenseRaw: pick("license"),
      scopeRaw: pick("scope"),
      holder: pick("holder"),
      source: pick("source"),
    });
  }
  if (!rows.length) return { ok: false, error: "empty" };
  return { ok: true, header, map, rows, delim };
}

/* ── 라이선스 읽기 ─────────────────────────────────────────── */
export function normalizeLicense(raw) {
  const s = norm(raw);
  if (NONE_WORDS.has(s.toLowerCase())) return { ok: false, reason: s ? "none" : "blank", raw: s };
  if (/\bOR\b/i.test(s) && !/^\(/.test(s)) {
    const parts = s.split(/\s+OR\s+/i).map((p) => p.trim());
    const read = parts.map((p) => normalizeLicense(p));
    const good = read.filter((x) => x.ok);
    if (!good.length) return { ok: false, reason: "unknown", raw: s };
    const order = { public: 0, permissive: 1, weak: 2, strong: 3, network: 4, restricted: 5 };
    const best = good.sort((a, b) => order[a.info.family] - order[b.info.family])[0];
    return { ok: true, id: s, dual: true, chosen: best.id, info: best.info };
  }
  const key = s.toLowerCase();
  const alias = ALIASES[key];
  const id = LICENSES[s] ? s : alias && LICENSES[alias] ? alias : "";
  if (id) {
    return { ok: true, id, info: LICENSES[id], alias: s !== id };
  }
  return { ok: false, reason: "unknown", raw: s };
}

export function scopeOf(raw) {
  const s = norm(raw).toLowerCase();
  if (!s) return { key: "", known: false };
  if (/(dev|개발|test|테스트|build|빌드|tool)/.test(s)) return { key: "dev", known: true };
  if (/(runtime|런타임|prod|운영|서비스|app|의존)/.test(s)) return { key: "runtime", known: true };
  return { key: "", known: false };
}

export function versionPinned(raw) {
  const s = norm(raw);
  if (!s) return false;
  if (/^[\^~*]/.test(s) || /^(latest|next|beta|alpha)$/i.test(s)) return false;
  if (/(\s-\s|\|\||x\.x|x$)/i.test(s)) return false;
  return /\d/.test(s);
}

export function sourcePinned(raw) {
  const s = norm(raw);
  if (!s) return true; // 출처 열이 없으면 레지스트리로 본다
  return !/(git\+|git:|github:|file:|https?:|link:|workspace:)/i.test(s);
}

/* ── 판정 ─────────────────────────────────────────────────── */
const round1 = (v) => Math.round(v * 10) / 10;

export function gradeOf(score) {
  if (score >= 95) return "A+";
  if (score >= 85) return "A";
  if (score >= 75) return "B";
  if (score >= 60) return "C";
  return "D";
}

export function bandOf(score) {
  if (score >= 95) return "ready";
  if (score >= 75) return "partial";
  return "poor";
}

const COPYLEFT_WEIGHT = {
  strong: { install: 1, online: 0, internal: 0 },
  network: { install: 1, online: 1, internal: 0.5 },
  weak: { install: 0.5, online: 0, internal: 0 },
  restricted: { install: 1, online: 0.5, internal: 0.5 },
};

export function analyze(text, opts = {}) {
  const table = parseTable(text);
  if (!table.ok) return { ok: false, error: table.error };
  const mode = MODES.some((m) => m.key === opts.mode) ? opts.mode : "install";
  const rows = table.rows;
  const findings = [];
  const add = (code, severity, row, data = {}) => {
    let f = findings.find((x) => x.code === code);
    if (!f) { f = { code, severity, rows: [], data: {} }; findings.push(f); }
    if (row != null && !f.rows.includes(row)) f.rows.push(row);
    for (const [k, v] of Object.entries(data)) {
      if (Array.isArray(v)) f.data[k] = [...new Set([...(f.data[k] || []), ...v])];
      else if (typeof v === "number") f.data[k] = (f.data[k] || 0) + v;
      else if (f.data[k] === undefined) f.data[k] = v;
    }
    const rank = { high: 3, med: 2, low: 1 };
    if (rank[severity] > rank[f.severity]) f.severity = severity;
  };

  const read = rows.map((r) => {
    const lic = normalizeLicense(r.licenseRaw);
    const scope = scopeOf(r.scopeRaw);
    return { row: r, lic, scope };
  });

  /* 1 — 식별자 */
  let identFail = 0;
  for (const x of read) {
    if (x.lic.ok) continue;
    if (x.lic.reason === "unknown") { identFail++; add("license_unknown", "high", x.row.i, { sample: x.lic.raw }); }
  }

  /* 2 — 누락 */
  let missingFail = 0;
  for (const x of read) {
    if (!x.lic.ok && (x.lic.reason === "blank" || x.lic.reason === "none")) {
      missingFail++;
      add(x.lic.reason === "blank" ? "license_missing" : "license_none", "high", x.row.i, { sample: x.row.licenseRaw });
    }
  }

  /* 3 — 카피레프트 */
  const runtime = read.filter((x) => x.scope.key === "runtime");
  let copyleftUnits = 0;
  for (const x of read) {
    if (x.scope.key !== "runtime" || !x.lic.ok) continue;
    const fam = x.lic.info.family;
    const w = (COPYLEFT_WEIGHT[fam] || {})[mode] || 0;
    if (!w) continue;
    copyleftUnits += w;
    const code = fam === "network" ? "copyleft_network" : fam === "weak" ? "copyleft_weak" : fam === "restricted" ? "license_restricted" : "copyleft_strong";
    add(code, fam === "weak" ? "med" : "high", x.row.i, { pkg: [x.row.pkg], licence: x.lic.id });
  }

  /* 4 — 알려진 충돌 (런타임 안에서) */
  const runtimeIds = new Set();
  for (const x of runtime) if (x.lic.ok) runtimeIds.add(x.lic.chosen || x.lic.id);
  const hitPairs = [];
  for (const c of CONFLICTS) {
    if (runtimeIds.has(c.a) && runtimeIds.has(c.b)) hitPairs.push(c);
  }
  let conflictRows = 0;
  if (hitPairs.length) {
    for (const x of runtime) {
      const id = x.lic.ok ? x.lic.chosen || x.lic.id : "";
      if (hitPairs.some((c) => c.a === id || c.b === id)) {
        conflictRows++;
        add("license_conflict", "high", x.row.i, { pairs: hitPairs.map((c) => `${c.a} + ${c.b}`), note: hitPairs[0].ko, noteEn: hitPairs[0].en });
      }
    }
  }

  /* 5 — 용도 구분 */
  let scopeFail = 0;
  for (const x of read) {
    if (!x.scope.known) { scopeFail++; add("scope_missing", "med", x.row.i); }
  }

  /* 6 — 버전·출처 고정 */
  let pinFail = 0;
  for (const r of rows) {
    let fa = false;
    if (!versionPinned(r.version)) { fa = true; pinFail++; add("version_unpinned", "med", r.i, { sample: r.version }); }
    if (!sourcePinned(r.source)) { fa = true; pinFail++; add("source_unpinned", "med", r.i, { sample: r.source }); }
    if (fa && pinFail > 0) { /* 이미 셈 */ }
  }
  pinFail = Math.min(pinFail, rows.length);

  /* 7 — 저작권자·고지 */
  let noticeFail = 0;
  let noticeDen = 0;
  for (const x of read) {
    if (!x.lic.ok || !x.lic.info.notice) continue;
    noticeDen++;
    if (!norm(x.row.holder)) { noticeFail++; add("notice_missing", "med", x.row.i, { pkg: [x.row.pkg], licence: x.lic.id }); }
  }

  /* 8 — 중복·버전 분열 */
  let dupFail = 0;
  const byPkg = new Map();
  for (const r of rows) {
    const key = norm(r.pkg).toLowerCase();
    if (!key) continue;
    if (!byPkg.has(key)) byPkg.set(key, []);
    byPkg.get(key).push(r);
  }
  for (const [, list] of byPkg) {
    if (list.length < 2) continue;
    for (const r of list) { dupFail++; add("dup_version", "med", r.i, { pkg: [r.pkg] }); }
  }

  /* 축 점수 — 지적의 심각도를 무겁게 센다(높음 1.5 · 보통 1 · 낮음 0.5).
     카피레프트는 배포 형태에 따른 의무 무게(copyleftUnits)를 그대로 쓴다. */
  const SEV_W = { high: 1.5, med: 1, low: 0.5 };
  const AXIS_CODES = {
    identify: ["license_unknown"],
    missing: ["license_missing", "license_none"],
    conflict: ["license_conflict"],
    scope: ["scope_missing"],
    pin: ["version_unpinned", "source_unpinned"],
    notice: ["notice_missing"],
    duplicate: ["dup_version"],
  };
  const unitsOf = (codes) => {
    const per = new Map();
    for (const code of codes) {
      const f = findings.find((x) => x.code === code);
      if (!f) continue;
      for (const row of f.rows) per.set(row, Math.max(per.get(row) || 0, SEV_W[f.severity] || 1));
    }
    return [...per.values()].reduce((a, b) => a + b, 0);
  };
  const den = {
    identify: rows.length,
    missing: rows.length,
    copyleft: Math.max(1, runtime.length),
    conflict: Math.max(1, runtime.length),
    scope: rows.length,
    pin: rows.length,
    notice: Math.max(1, noticeDen),
    duplicate: rows.length,
  };
  const fail = {
    identify: unitsOf(AXIS_CODES.identify),
    missing: unitsOf(AXIS_CODES.missing),
    copyleft: copyleftUnits,
    conflict: unitsOf(AXIS_CODES.conflict),
    scope: unitsOf(AXIS_CODES.scope),
    pin: unitsOf(AXIS_CODES.pin),
    notice: unitsOf(AXIS_CODES.notice),
    duplicate: unitsOf(AXIS_CODES.duplicate),
  };
  const axes = {};
  for (const a of AXES) {
    const ratio = Math.min(1, fail[a.key] / den[a.key]);
    axes[a.key] = round1(a.max * (1 - ratio));
  }
  const score = round1(AXES.reduce((s, a) => s + axes[a.key], 0));

  /* 패키지별 위험 */
  const rowScore = read.map((x) => {
    let risk = 0;
    if (!x.lic.ok) risk += 18;
    const fam = x.lic.ok ? x.lic.info.family : "";
    if (x.scope.key === "runtime") risk += ((COPYLEFT_WEIGHT[fam] || {})[mode] || 0) * 20;
    if (hitPairs.length && x.lic.ok) {
      const id = x.lic.chosen || x.lic.id;
      if (hitPairs.some((c) => c.a === id || c.b === id)) risk += 15;
    }
    if (!x.scope.known) risk += 8;
    if (!versionPinned(x.row.version) || !sourcePinned(x.row.source)) risk += 8;
    if (x.lic.ok && x.lic.info.notice && !norm(x.row.holder)) risk += 6;
    if ((byPkg.get(norm(x.row.pkg).toLowerCase()) || []).length > 1) risk += 6;
    return {
      i: x.row.i, pkg: x.row.pkg || `#${x.row.i}`, version: x.row.version,
      licence: x.lic.ok ? x.lic.id : x.row.licenseRaw || "—",
      family: fam, score: Math.max(0, round1(100 - risk)), risk: round1(risk),
    };
  });

  /* 라이선스 표 */
  const licMap = new Map();
  for (const x of read) {
    const key = x.lic.ok ? x.lic.id : x.lic.reason === "unknown" ? `? ${x.lic.raw}` : x.lic.reason === "blank" ? "" : x.lic.raw;
    const label = key || "";
    if (!licMap.has(label)) {
      licMap.set(label, { id: label, family: x.lic.ok ? x.lic.info.family : "unknown", count: 0, pkgs: [], notice: x.lic.ok ? !!x.lic.info.notice : false });
    }
    const e = licMap.get(label);
    e.count++;
    if (x.row.pkg) e.pkgs.push(x.row.pkg);
  }
  const licTable = [...licMap.values()].sort((a, b) => b.count - a.count);

  const counts = { high: 0, med: 0, low: 0 };
  for (const f of findings) counts[f.severity]++;
  const order = { high: 0, med: 1, low: 2 };
  findings.sort((a, b) => order[a.severity] - order[b.severity]);

  const stats = {
    rows: rows.length,
    runtime: runtime.length,
    dev: rows.length - runtime.length,
    known: read.filter((x) => x.lic.ok).length,
    notices: noticeDen,
    noticeFail,
    copyleftUnits: round1(copyleftUnits),
    conflicts: hitPairs.length,
    findings: findings.length,
    highCount: counts.high,
    medCount: counts.med,
    lowCount: counts.low,
    avgRow: round1(rowScore.reduce((s, x) => s + x.score, 0) / Math.max(1, rowScore.length)),
    worst: rowScore.slice().sort((a, b) => a.score - b.score)[0] || null,
    mode,
    licCount: new Set(read.filter((x) => x.lic.ok).map((x) => x.lic.id)).size,
  };

  return {
    ok: true, score, grade: gradeOf(score), band: bandOf(score), axes, findings,
    rows, read, rowScore, licTable, stats, mode, ruleDate: RULE_DATE, version: VERSION,
  };
}

export function noticeText(r, lang = "ko") {
  const en = lang === "en";
  const head = en
    ? "THIRD-PARTY NOTICES\n\nThis product includes the following third-party components.\n"
    : "제3자 소프트웨어 고지\n\n이 제품은 다음 제3자 구성요소를 포함합니다.\n";
  const byLic = new Map();
  for (const x of r.read) {
    if (!x.lic.ok) continue;
    const key = x.lic.id;
    if (!byLic.has(key)) byLic.set(key, []);
    byLic.get(key).push(x);
  }
  const parts = [head];
  for (const [lic, list] of [...byLic.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    parts.push(`\n[${lic}]\n`);
    for (const x of list) {
      const holder = norm(x.row.holder) || (en ? "(copyright holder not recorded)" : "(저작권자 미기재)");
      parts.push(`- ${x.row.pkg} ${x.row.version || ""} — ${holder}\n`);
    }
  }
  const unknown = r.read.filter((x) => !x.lic.ok);
  if (unknown.length) {
    parts.push(en ? "\n[Unresolved licences — check before release]\n" : "\n[확인 필요 — 배포 전에 라이선스를 확정하세요]\n");
    for (const x of unknown) parts.push(`- ${x.row.pkg} ${x.row.version || ""} — ${x.lic.raw || (en ? "no licence" : "미기재")}\n`);
  }
  return parts.join("");
}

export function toCsv(r, lang = "ko") {
  const en = lang === "en";
  const head = en
    ? ["Row", "Package", "Version", "Licence", "Family", "Scope", "Copyright holder", "Risk score"]
    : ["행", "패키지", "버전", "라이선스", "계열", "용도", "저작권자", "위험 점수"];
  const lines = [head.join(",")];
  for (const x of r.read) {
    const rs = r.rowScore.find((s) => s.i === x.row.i) || { score: 0 };
    const cells = [
      String(x.row.i), x.row.pkg, x.row.version, x.lic.ok ? x.lic.id : x.lic.raw,
      x.lic.ok ? x.lic.info.family : "unknown", x.scope.key || "?",
      x.row.holder, rs.score.toFixed(1),
    ];
    lines.push(cells.map((c) => (/[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : String(c))).join(","));
  }
  return lines.join("\n") + "\n";
}
