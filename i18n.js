/*!
 * i18n.template.js v2.1 — KO/EN bilingual overlay, zero network requests.
 *
 *   <script src="./i18n.js" data-base="ko" data-slot=".topbar__inner" data-theme="light" defer></script>
 *
 * Language resolution, highest priority first:
 *   1. URL            ?lang=ko | ?lang=en      (explicit; remembered for this browser)
 *   2. localStorage   i18n-lang                (the visitor pressed KO | EN)
 *   3. automatic      timezone Asia/Seoul or navigator.language "ko*" → ko, else en
 * Search/preview bots are left on the base language so the Korean original stays indexed.
 *
 * The KO/EN control sits in the header (data-slot); on ≤640px, or inside a header that
 * has backdrop-filter/transform, it moves to <body> as a fixed 44×44 pill (a fixed child
 * of a filtered element would be positioned by that element, not the viewport).
 * <html lang> and data-lang are set synchronously so hub-nav.js (which watches them)
 * follows without extra wiring.
 *
 * Dictionary keys are Korean strings exactly as rendered; values are the English edition.
 * Inline markup (<em>, <b>, <a>) is allowed in values.
 */
(function () {
  'use strict';

  var DICT = {
"01 — 대장": "01 — Inventory",
"02 — 판정": "02 — Verdict",
"03 — 패키지": "03 — Packages",
"04 — 할 일": "04 — To do",
"05 — 보고서": "05 — Report",
"06 — 규칙": "06 — Rules",
"16행 · 6열": "16 rows · 6 columns",
"80–90점": "80–90",
"80점 미만": "under 80",
"90점 이상": "90 or above",
"CSV 저장": "Save CSV",
"GitHub 저장소": "GitHub repository",
"Licensecheck 홈": "Licensecheck home",
"MIT 라이선스": "MIT licence",
"Markdown 저장": "Save Markdown",
"© 2026 송창기 · MIT License · 개인정보 처리 없음(no server)": "© 2026 Song Chang-gi · MIT License · no personal data (no server)",
"· 외부 CDN 0 · 정적 페이지": "· no external CDN · static page",
"가장 낮은 패키지": "lowest package",
"강한 카피레프트는 설치본이나 소스를 넘길 때 소스 제공 의무가 문제되고, AGPL은 코드를 넘기지 않고 서비스로만 제공해도 네트워크 이용자에게 소스를 제공해야 하는 것으로 봅니다. 사내 전용은 배포가 아니므로 GPL을 세지 않습니다. 이 판정은 확인이 필요한 지점을 가릴 뿐 위법 여부를 정하지 않습니다.": "Strong copyleft raises the source-offer duty when you hand over an installer or the source, and AGPL is read as reaching users of a service even when no code is shipped. Internal use is not distribution, so GPL is not counted there. This check marks the points to review; it does not decide whether anything is unlawful.",
"개발": "dev",
"계열": "Family",
"계열 필터": "Filter by family",
"고지": "notices",
"고지문 초안": "Notice draft",
"규칙": "Rules",
"낮음": "Low",
"내 대장 넣기": "Try my own inventory",
"네트워크": "network",
"높음": "High",
"누락": "missing",
"대장": "Inventory",
"대장 넣기로 바로 가기": "Skip to the inventory input",
"대장 파일 고르기": "Choose an inventory file",
"대장은 남지 않는다": "The inventory does not stay",
"라이선스": "Licences",
"라이선스 정합 점수": "Licence compliance score",
"라이선스는 계열로 읽는다": "A licence is read as a family",
"라이선스와 의무": "Licences and duties",
"런타임": "runtime",
"막대 하나가 패키지 하나이고, 길이는 그 패키지의 안전 점수(100에서 위험을 뺀 값)입니다. 80점 아래 패키지는 표시를 붙였습니다. 낮은 것부터 확인하면 배포 전에 걸리는 곳이 가장 빨리 줄어듭니다.": "One bar is one package and its length is that package's safety score (100 minus its risk). Packages under 80 are marked. Working from the lowest clears the blockers fastest.",
"만든 사람": "Made by",
"머리글 예 — 패키지, 버전, 라이선스, 용도, 저작권자, 출처. 라이선스는 SPDX 식별자(MIT, Apache-2.0, GPL-3.0-only)로 적는 것이 가장 좋고, 흔한 표기(Apache 2.0, GPLv3)도 알아봅니다. 없는 열은 건너뜁니다.": "Header example — package, version, licence, scope, copyright holder, registry. Write licences as SPDX identifiers (MIT, Apache-2.0, GPL-3.0-only); common forms such as Apache 2.0 or GPLv3 are recognised too. Absent columns are skipped.",
"머리글 한 줄과 패키지마다 한 줄이면 됩니다. 쉼표와 탭을 모두 받고, npm ls를 정리한 표를 붙여넣어도 됩니다. 배포 형태를 고르면 카피레프트 노출을 그 형태에 맞춰 다시 셉니다. 대장은 브라우저 안에서만 읽습니다.": "One header line and one line per package is enough. Commas and tabs both work, and a table built from npm ls pastes as is. Choosing a distribution mode recounts copyleft exposure for that mode. The inventory is read in the browser only.",
"무엇을 세고, 무엇은 세지 않는가": "What is counted, and what is not",
"문장 복사": "Copy sentences",
"문장마다 그 숫자가 나온 조건(행 수, 배포 형태, 적용한 규칙)을 함께 적습니다. 이 보고서는 법률 검토를 대신하지 않고, 배포 전에 확인할 근거만 남깁니다. 고지문 초안은 대장의 저작권자 표기로 만듭니다.": "Every sentence carries the conditions that produced the number — row count, distribution mode, rules applied. This report does not replace legal review; it leaves the evidence to check before release. The notice draft is built from the copyright lines in the inventory.",
"미확인": "Unknown",
"바닥글 링크": "Footer links",
"바로 판정하기": "Try the sample",
"발견한 것": "What was found",
"배포 형태": "Distribution mode",
"배포 형태를 바꾸면 카피레프트 노출과 점수가 바로 다시 계산됩니다.": "Changing the distribution mode recomputes copyleft exposure and the score at once.",
"배포할 때 할 일": "What to do before release",
"버전": "Version",
"버전 고정": "Pinned version",
"보고서": "Report",
"보통": "Medium",
"붙여넣은 대장은 브라우저 안에서만 읽고, 판정이 끝나면 아무것도 저장하지 않습니다. 내려받는 보고서·CSV·고지문은 사용자가 직접 저장할 때만 만들어집니다. 표본은 모두 가상 기관의 가상 패키지입니다.": "A pasted inventory is read in the browser only, and nothing is kept once the check ends. The report, CSV and notice are created only when you save them. Every sample is an invented package from an invented institution.",
"비어 있음": "empty",
"비우기": "Clear",
"사내 전용 — 밖에 내보내지 않는다": "Internal only — not released outside",
"사용 안내": "User guide",
"설치형 배포 — 설치본·소스를 넘긴다": "Distributed build — you hand over an installer or source",
"숫자에 조건을 붙여": "Put the conditions next to the numbers",
"식별자": "Identifier",
"심각도 필터": "Filter by severity",
"어느 패키지가 가장 위험한가": "Which package carries the most risk",
"어느 패키지부터 확인할까": "Which package to review first",
"여덟 신호": "Eight signals",
"여덟 신호 가운데 넷": "Four of the eight signals",
"온라인 서비스 — 코드는 넘기지 않는다": "Online service — you do not hand over the code",
"의무는 배포 형태에 달려 있다": "The duty depends on how you distribute",
"의무를 지켰는가": "meet its obligations",
"의존성 대장": "Dependency inventory",
"의존성 대장에서 라이선스 식별자·누락·카피레프트 노출·알려진 충돌·용도 구분·버전 고정·저작권자 고지·중복을 여덟 신호로 판정하고, 확인할 패키지와 고지문 초안을 남기는 정적 페이지입니다. 대장을 저장하거나 어디로 보내지 않습니다.": "A static page that judges a dependency inventory on licence identifiers, missing licences, copyleft exposure, known conflicts, scope, pinned versions, copyright notices and duplicates, and leaves the packages to review plus a notice draft. It neither stores nor sends the inventory.",
"의존성 대장을 그대로 넣으면 행마다 여덟 신호 — 라이선스 식별자 인식, 라이선스 누락, 배포 형태에 따른 카피레프트 노출, 알려진 충돌, 런타임·개발 용도 구분, 버전·출처 고정, 저작권자·고지 정보, 중복과 버전 분열 — 를 견주어 어느 패키지가 확인을 기다리는지 가려냅니다. 배포 형태(설치형·온라인·사내 전용)를 고르면 같은 대장의 노출이 달라지고, 고지문 초안까지 만들어 줍니다. 대장은 저장되지도 전송되지도 않습니다.": "Paste the dependency inventory as it is: for each row Licensecheck compares eight signals — whether the licence identifier is known, licences left empty, copyleft exposure under your distribution mode, known conflicts, runtime versus development scope, pinned versions and sources, copyright notice data, and duplicates — and shows which packages wait for review. Choosing a distribution mode (distributed build, online service, internal only) changes the exposure, and it drafts the third-party notice for you. The inventory is neither stored nor sent.",
"의존성 대장을 그대로 넣으세요": "Paste the dependency inventory as it is",
"의존성 라이선스 판정": "Dependency licence check",
"이 도구는 법률 자문이 아닙니다. 라이선스 원문의 예외·특허 조항, 코드를 정적·동적으로 링크한 방식, 실제 배포 경로는 대장으로 알 수 없습니다. 판정이 “확인”이면 확인이 필요한 것이고, “정상”이어도 의무가 없다는 뜻은 아닙니다. 배포 전에 기관의 법무·계약 담당과 라이선스 원문을 함께 보세요.": "This tool is not legal advice. It cannot know the exceptions and patent clauses in a licence, whether the code is linked statically or dynamically, or the actual distribution path. A verdict of “check” means a review is needed, and “ok” does not mean there is no duty. Read the licences with your legal or contracts team before release.",
"이 도구는 브라우저에서 대장을 셉니다. JavaScript를 켜 주세요.": "This tool counts the inventory in your browser. Please turn on JavaScript.",
"이 저장소는": "Did this repository",
"이번에 고칠 세 가지": "Three things to fix now",
"인쇄 · PDF": "Print · PDF",
"전송": "sent",
"전체": "All",
"점 만점": "point scale",
"점수는 여덟 신호의 합입니다. 점수와 별도로, 이 도구가 보지 못하는 것(실제 배포 방식, 라이선스 원문의 예외 조항, 코드를 어떻게 링크했는지)을 늘 함께 적습니다.": "The score is the sum of eight signals. Apart from the score, the page always says what this check cannot know: how you actually distribute, exceptions written into the licence text, and how the code is linked.",
"점수를 가장 많이 잃은 신호부터 정합니다. 고친 뒤 같은 대장을 다시 넣어 점수와 지적 수가 어떻게 움직이는지 남기세요.": "They start from the signal that lost the most. After fixing, put the same inventory in again and record how the score and the number of findings move.",
"주요 섹션": "Main sections",
"지적 11건": "11 findings",
"충돌": "Conflict",
"카피레프트": "Copyleft",
"판정": "Verdict",
"판정 규칙": "Verdict rules",
"판정 기준": "Verdict rules",
"판정 신호": "decision signals",
"판정하기": "Judge",
"패키지": "Packages",
"패키지 수": "Packages",
"패키지별 점수": "Score by package",
"평균": "average",
"표기를 SPDX 식별자로 바꾼 뒤 계열을 나눕니다 — 허용(MIT·Apache-2.0·BSD·ISC), 약한 카피레프트(MPL·EPL·LGPL), 강한 카피레프트(GPL), 네트워크 카피레프트(AGPL), 제한(SSPL·BUSL). “MIT OR Apache-2.0”처럼 고를 수 있는 이중 표기는 덜 제한적인 쪽을 고른 것으로 봅니다.": "The label is converted to its SPDX identifier and sorted into a family — permissive (MIT, Apache-2.0, BSD, ISC), weak copyleft (MPL, EPL, LGPL), strong copyleft (GPL), network copyleft (AGPL) and restricted (SSPL, BUSL). A dual label such as “MIT OR Apache-2.0” is read as choosing the less restrictive option.",
"표본 · 한빛공원 기록포털 의존성 16건": "Sample · Hanbit Park records portal, 16 dependencies",
"표본 — 손볼 곳이 많은 대장": "Sample — an inventory with many places to fix",
"표본 — 의무를 갖춘 대장": "Sample — an inventory that meets its duties",
"표본 의존성 대장 판정 요약": "Sample inventory verdict summary",
"할 일": "To do",
"허용": "Permissive",
"확인 목록": "Checklist"
};
  var RULES = [];
  var TITLE_EN = "Licensecheck — did this repository meet its obligations";
  var META_EN = {"og:locale": "en_US", "og:title": "Did this repository meet its obligations", "og:description": "Paste a dependency inventory and Licensecheck checks licence identifiers, missing licences, copyleft exposure by distribution mode, known conflicts, scope, pinned versions, copyright notices and duplicates — with the packages to review and a notice draft. The inventory is never sent.", "twitter:title": "Licensecheck — did this repository meet its obligations", "twitter:description": "Licence families, copyleft and notice duties on one screen. In the browser only.", "description": "Judge a dependency inventory on licence identifiers, missing licences, copyleft exposure by distribution mode, known conflicts, scope, pinned versions, copyright notices and duplicates, and get the packages to review plus a third-party notice draft. The inventory never leaves the browser."};
  var SITE_CSS = "";

  var KO = /[\uac00-\ud7af]/;
  var KO_G = /[\uac00-\ud7af]/g;
  var LS_KEY = 'i18n-lang';
  var BOT = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|pinterest|kakaotalk|telegrambot|whatsapp|discordbot/i;

  var script = document.currentScript || document.querySelector('script[src*="i18n.js"]');
  var ds = (script && script.dataset) || {};
  var slotSel = ds.slot || '';
  var baseLang = (ds.base || 'ko').toLowerCase().slice(0, 2) === 'en' ? 'en' : 'ko';
  if (ds.key) LS_KEY = ds.key;

  var params = null;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }

  function paramLang() {
    try {
      var v = String((params && params.get('lang')) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function storedLang() {
    try {
      var v = String(localStorage.getItem(LS_KEY) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function remember(lang) {
    try { localStorage.setItem(LS_KEY, lang); } catch (e) { /* private mode */ }
  }

  function autoLang() {
    try {
      if (BOT.test(navigator.userAgent || '')) return baseLang;
      var tz = '';
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { tz = ''; }
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      if (tz === 'Asia/Seoul' || nav.indexOf('ko') === 0) return 'ko';
      return 'en';
    } catch (e) { return baseLang; }
  }

  var qLang = paramLang();
  var lang, source;
  if (qLang) {
    lang = qLang;
    source = 'url';
    remember(lang);          // a shared ?lang=en link keeps its language on later pages
  } else {
    var s = storedLang();
    if (s) { lang = s; source = 'stored'; }
    else { lang = autoLang(); source = 'auto'; }
  }
  var isEN = lang === 'en';

  /* 계열 내비(hub-nav.js)가 실행 순서와 무관하게 같은 언어를 보도록 즉시 동기화한다. */
  try {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('data-i18n-source', source);
  } catch (e) { /* noop */ }

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function lookup(s) {
    var k = norm(s);
    if (!k || !KO.test(k)) return null;
    return Object.prototype.hasOwnProperty.call(DICT, k) ? DICT[k] : null;
  }

  /* Dynamic strings (counts, dates, numbers) — an ordered rule list per site. */
  /* 억원 → KRW with a readable magnitude (437억원 → KRW 43.7bn, 74,000억원 → KRW 7.4tn). */
  function eok(n) {
    if (!isFinite(n)) return null;
    var v, u;
    if (n >= 10000) { v = n / 10000; u = 'tn'; }
    else if (n >= 10) { v = n / 10; u = 'bn'; }
    else { v = n * 100; u = 'm'; }
    var d = v >= 100 ? 0 : 1;
    return 'KRW ' + v.toFixed(d).replace(/\.0$/, '') + u;
  }

  function ruleify(s) {
    if (!KO.test(s)) return null;
    var out = s;
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i], fmt = r[3] || '';
      try {
        if (fmt === 'eok') {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), function (m, g1) {
            var t = eok(parseFloat(String(g1).replace(/,/g, '')));
            return t == null ? m : t;
          });
        } else {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), r[2]);
        }
      } catch (e) { /* noop */ }
    }
    /* Accept a partial rule pass when most of the Korean is gone — the echo of a
       user's own query (?q=진료기록부) legitimately stays in Korean. */
    if (out === s) return null;
    var before = (s.match(KO_G) || []).length, after = (out.match(KO_G) || []).length;
    return !after || after <= before * 0.4 ? out : null;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description'];

  function applyAttrs(root) {
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt],[aria-description]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], tag = (el.tagName || '').toLowerCase();
      if (tag === 'script' || tag === 'style') continue;
      for (var j = 0; j < ATTRS.length; j++) {
        var a = ATTRS[j], v = el.getAttribute(a);
        if (!v || !KO.test(v)) continue;
        var t = lookup(v) || ruleify(v);
        if (t != null) el.setAttribute(a, t);
      }
    }
  }

  /* A text node inside <pre>/<code> can hold several lines; translate line by line so the
     terminal layout and its indentation survive. */
  function applyLines(n) {
    var raw = n.nodeValue;
    if (raw.indexOf('\n') < 0) return null;
    var lines = raw.split('\n'), hit = false;
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !KO.test(m[2])) continue;
      var t = lookup(m[2]) || ruleify(m[2]);
      if (t != null) { lines[i] = m[1] + t + m[3]; hit = true; }
    }
    return hit ? lines.join('\n') : null;
  }

  function applyTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var jobs = [], n, t, r;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !KO.test(n.nodeValue)) continue;
      var parent = (n.parentNode && n.parentNode.nodeName || '').toLowerCase();
      if (parent === 'script' || parent === 'style') continue;   /* JS/CSS 문자열은 건드리지 않는다 */
      t = lookup(n.nodeValue);
      if (t != null) { jobs.push([n, t, 1]); continue; }
      var pl = applyLines(n);
      if (pl != null) { jobs.push([n, pl, 0]); continue; }
      r = ruleify(n.nodeValue);
      if (r != null) jobs.push([n, r, 0]);
    }
    for (var i = 0; i < jobs.length; i++) {
      if (!jobs[i][2]) { jobs[i][0].nodeValue = jobs[i][1]; continue; }
      var raw = jobs[i][0].nodeValue;
      var lead = (raw.match(/^\s*/) || [''])[0];
      var trail = (raw.match(/\s*$/) || [''])[0];
      jobs[i][0].nodeValue = lead + jobs[i][1] + trail;
    }
  }

  /* Block pass: a sentence split by inline markup (<b>, <br>, <em>) is matched whole.
     Only an element that holds Korean in its *own* text nodes qualifies — a decorative
     container (<div class="ph"><span class="dots">…</span><b>실측 규모</b></div>) whose
     Korean sits inside styled children keeps its structure; the child is translated by
     the text-node pass instead. Interactive or media descendants are never replaced
     unless the EN edition carries its own <a>/<button> markup. */
  var BLOCK_SEL = 'h1,h2,h3,h4,h5,h6,p,li,td,th,summary,figcaption,dt,dd,blockquote,caption,label,div,strong,em,b,small';
  var GUARD = 'a,button,input,select,textarea,img,svg,video,iframe,audio,[role="button"],[onclick]';

  function ownText(el) {
    var s = '';
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) s += n.nodeValue;
    }
    return s;
  }

  function applyBlocks(root) {
    var els = root.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.children.length) continue;
      if (!KO.test(ownText(el))) continue;
      if (!KO.test(el.textContent)) continue;
      var t = lookup(el.innerText) || lookup(el.textContent);
      if (t == null) continue;
      if (el.querySelector(GUARD) && t.indexOf('<a ') === -1 && t.indexOf('<button') === -1) continue;
      el.innerHTML = t;
    }
  }

  function setMeta() {
    if (!isEN) return;
    if (TITLE_EN && document.title !== TITLE_EN) document.title = TITLE_EN;
    for (var k in META_EN) {
      if (!Object.prototype.hasOwnProperty.call(META_EN, k)) continue;
      var el = document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]');
      if (el) el.setAttribute('content', META_EN[k]);
    }
  }

  var applying = false;
  function applyAll() {
    if (applying) return;
    applying = true;
    try {
      if (document.body) {
        applyBlocks(document.body);
        applyTextNodes(document.body);
        applyAttrs(document.body);
      }
      setMeta();
    } finally { applying = false; }
  }

  /* ── KO/EN control — header slot, fixed pill as fallback ─────────────────── */
  var CSS = '' +
    '.ls{--ls-line:rgba(127,127,127,.42);--ls-hover:rgba(127,127,127,.14);--ls-on:rgba(127,127,127,.20);' +
    '--ls-ink:#0f172a;color:var(--ls-ink);' +
    'display:inline-flex;align-items:center;gap:0;flex:0 0 auto;padding:2px;border:1px solid var(--ls-line);' +
    'border-radius:999px;font:800 12px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;' +
    'letter-spacing:.04em;vertical-align:middle}' +
    '.ls[data-ink="light"]{--ls-ink:#f5f7fa;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24)}' +
    '.ls a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 10px;' +
    'border-radius:999px;color:var(--ls-ink);text-decoration:none;transition:background-color .18s,color .18s}' +
    '.ls a:hover{background:var(--ls-hover)}' +
    '.ls a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '.ls a[aria-current="true"]{background:var(--ls-on);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px}' +
    '.ls-sep{width:1px;height:14px;background:var(--ls-line)}' +
    '.ls .ls-d{display:contents}' +
    '.ls .ls-m{display:none}' +
    '@media (max-width:640px){.ls .ls-d{display:none}.ls .ls-m{display:inline-flex}}' +
    /* 떠 있는 필: backdrop-filter/transform 이 걸린 헤더 안에서는 position:fixed 의 기준이
       그 헤더가 되므로 body 로 옮겨 단다. 어두운 판 위에서도 4.5:1 이 넘는 밝은 잉크. */
    '.ls[data-placed="float"]{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    '--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    'background:rgba(18,22,30,.92);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);' +
    'box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '.ls[data-placed="float"] a{min-width:44px;min-height:44px}' +
    '#ls-fixed{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    'background:rgba(18,22,30,.92);color:#f8fafc;--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);' +
    '--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    '-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '#ls-fixed a{min-width:44px;min-height:44px}' +
    '#ls-fixed[data-inv="1"]{background:rgba(255,255,255,.94);color:#0f172a;--ls-ink:#0f172a;' +
    '--ls-line:rgba(15,23,42,.20);--ls-hover:rgba(15,23,42,.06);--ls-on:rgba(15,23,42,.12)}' +
    '@media print{.ls,#ls-fixed{display:none}}';

  function hrefFor(target) {
    var u;
    try { u = new URL(location.href); } catch (e) {
      return target === 'en' ? '?lang=en' : '?lang=ko';
    }
    u.searchParams.set('lang', target);   /* KO 쪽도 lang=ko 로 못 박아 공유·재방문에 같은 언어가 뜨게 */
    return u.pathname + (u.search || '') + u.hash;
  }

  function esc(s) { return String(s).replace(/"/g, '%22').replace(/</g, '%3C'); }

  function buildSwitch() {
    if (document.getElementById('ls-fixed') || document.querySelector('.ls')) return;
    var st = document.createElement('style');
    st.textContent = CSS + SITE_CSS;
    document.head.appendChild(st);

    var box = document.createElement('div');
    box.className = 'ls';
    box.setAttribute('data-ink', ds.ink || 'dark');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', isEN ? 'Language' : 'Language / 언어');
    box.innerHTML =
      '<span class="ls-d">' +
      '<a href="' + esc(hrefFor('ko')) + '" lang="ko" hreflang="ko" data-set="ko"' + (isEN ? '' : ' aria-current="true"') + '>KO</a>' +
      '<span class="ls-sep" aria-hidden="true"></span>' +
      '<a href="' + esc(hrefFor('en')) + '" lang="en" hreflang="en" data-set="en"' + (isEN ? ' aria-current="true"' : '') + '>EN</a>' +
      '</span>' +
      '<a class="ls-m" href="' + esc(hrefFor(isEN ? 'ko' : 'en')) + '" lang="' + (isEN ? 'ko' : 'en') + '"' +
      ' data-set="' + (isEN ? 'ko' : 'en') + '" hreflang="' + (isEN ? 'ko' : 'en') + '"' +
      ' aria-label="' + (isEN ? 'View in Korean' : 'View in English') + '">' +
      (isEN ? 'KO' : 'EN') + '</a>';

    /* 토글 클릭 = 수동 선택 → localStorage 에 남겨 다음 페이지·재방문에도 유지. */
    box.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target;
      while (a && a !== box && !(a.getAttribute && a.getAttribute('data-set'))) a = a.parentNode;
      if (a && a !== box) remember(a.getAttribute('data-set'));
    });

    var host = null;
    if (slotSel) {
      try { host = document.querySelector(slotSel); } catch (e) { host = null; }
    }

    function narrow() {
      try { return window.matchMedia('(max-width:640px)').matches; } catch (e) { return false; }
    }
    /* 헤더에 backdrop-filter 가 있으면 fixed 자식이 뷰포트가 아니라 그 헤더 기준으로
       놓인다 → body 로 옮긴다(transform 은 애니메이션 중인 헤더까지 끌어내지 않도록 보지 않는다). */
    function filtered(el) {
      try {
        var cs = window.getComputedStyle(el);
        var v = cs.backdropFilter || cs.webkitBackdropFilter || '';
        return !!v && v !== 'none';
      } catch (e) { return false; }
    }
    function place() {
      if (!host) {
        box.id = 'ls-fixed';
        box.setAttribute('data-placed', 'float');
        if (box.parentNode !== document.body) document.body.appendChild(box);
        return;
      }
      var float = narrow() || filtered(host);
      var target = float ? document.body : host;
      if (box.parentNode !== target) target.appendChild(box);
      box.setAttribute('data-placed', float ? 'float' : 'header');
    }
    place();
    if (window.matchMedia) {
      try {
        var mq = window.matchMedia('(max-width:640px)');
        if (mq.addEventListener) mq.addEventListener('change', place);
        else if (mq.addListener) mq.addListener(place);
      } catch (e) { /* noop */ }
    }
    window.addEventListener('resize', place, { passive: true });
  }

  function start() {
    if (isEN) applyAll();
    buildSwitch();
    if (!isEN) return;
    // dynamic content (React views, hub-nav, tab panels) — re-apply as it appears
    var pending = false;
    var obs = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; applyAll(); }, 60);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function boot() {
    var delay = Number(ds.delay || 0);
    if (ds.when === 'load') setTimeout(start, delay || 150);
    else start();
  }
  if (document.readyState === 'complete') boot();
  else if (ds.when === 'load') window.addEventListener('load', boot);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
