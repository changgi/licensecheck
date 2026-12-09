#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Licensecheck 영문 사전을 만든다(키 = 화면에 보이는 한국어 그대로).

  python3 scripts/build_dict.py     → data/i18n-ko-en.json
"""
from __future__ import annotations

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]

DICT = {
    "__title_en": "Licensecheck — did this repository meet its obligations",
    "__meta": {
        "og:locale": "en_US",
        "og:title": "Did this repository meet its obligations",
        "og:description": "Paste a dependency inventory and Licensecheck checks licence identifiers, missing licences, copyleft exposure by distribution mode, known conflicts, scope, pinned versions, copyright notices and duplicates — with the packages to review and a notice draft. The inventory is never sent.",
        "twitter:title": "Licensecheck — did this repository meet its obligations",
        "twitter:description": "Licence families, copyleft and notice duties on one screen. In the browser only.",
        "description": "Judge a dependency inventory on licence identifiers, missing licences, copyleft exposure by distribution mode, known conflicts, scope, pinned versions, copyright notices and duplicates, and get the packages to review plus a third-party notice draft. The inventory never leaves the browser.",
    },
    "__css": "",
    # ── 머리말 · 내비 ─────────────────────────────────────────────
    "Licensecheck 홈": "Licensecheck home",
    "의존성 라이선스 판정": "Dependency licence check",
    "주요 섹션": "Main sections",
    "대장": "Inventory",
    "판정": "Verdict",
    "패키지": "Packages",
    "라이선스": "Licences",
    "할 일": "To do",
    "보고서": "Report",
    "규칙": "Rules",
    "대장 넣기로 바로 가기": "Skip to the inventory input",
    # ── 히어로 ───────────────────────────────────────────────────
    "이 저장소는": "Did this repository",
    "의무를 지켰는가": "meet its obligations",
    "의존성 대장을 그대로 넣으면 행마다 여덟 신호 — 라이선스 식별자 인식, 라이선스 누락, 배포 형태에 따른 카피레프트 노출, 알려진 충돌, 런타임·개발 용도 구분, 버전·출처 고정, 저작권자·고지 정보, 중복과 버전 분열 — 를 견주어 어느 패키지가 확인을 기다리는지 가려냅니다. 배포 형태(설치형·온라인·사내 전용)를 고르면 같은 대장의 노출이 달라지고, 고지문 초안까지 만들어 줍니다. 대장은 저장되지도 전송되지도 않습니다.": "Paste the dependency inventory as it is: for each row Licensecheck compares eight signals — whether the licence identifier is known, licences left empty, copyleft exposure under your distribution mode, known conflicts, runtime versus development scope, pinned versions and sources, copyright notice data, and duplicates — and shows which packages wait for review. Choosing a distribution mode (distributed build, online service, internal only) changes the exposure, and it drafts the third-party notice for you. The inventory is neither stored nor sent.",
    "바로 판정하기": "Try the sample",
    "내 대장 넣기": "Try my own inventory",
    "판정 규칙": "Verdict rules",
    "판정 신호": "decision signals",
    "배포 형태": "Distribution mode",
    "점 만점": "point scale",
    "전송": "sent",
    "표본 · 한빛공원 기록포털 의존성 16건": "Sample · Hanbit Park records portal, 16 dependencies",
    "16행 · 6열": "16 rows · 6 columns",
    "지적 11건": "11 findings",
    "식별자": "Identifier",
    "카피레프트": "Copyleft",
    "충돌": "Conflict",
    "버전 고정": "Pinned version",
    "네트워크": "network",
    "비어 있음": "empty",
    "누락": "missing",
    "런타임": "runtime",
    "개발": "dev",
    "고지": "notices",
    # ── 01 대장 ──────────────────────────────────────────────────
    "01 — 대장": "01 — Inventory",
    "의존성 대장을 그대로 넣으세요": "Paste the dependency inventory as it is",
    "머리글 한 줄과 패키지마다 한 줄이면 됩니다. 쉼표와 탭을 모두 받고, npm ls를 정리한 표를 붙여넣어도 됩니다. 배포 형태를 고르면 카피레프트 노출을 그 형태에 맞춰 다시 셉니다. 대장은 브라우저 안에서만 읽습니다.": "One header line and one line per package is enough. Commas and tabs both work, and a table built from npm ls pastes as is. Choosing a distribution mode recounts copyleft exposure for that mode. The inventory is read in the browser only.",
    "의존성 대장": "Dependency inventory",
    "대장 파일 고르기": "Choose an inventory file",
    "표본 — 손볼 곳이 많은 대장": "Sample — an inventory with many places to fix",
    "표본 — 의무를 갖춘 대장": "Sample — an inventory that meets its duties",
    "판정하기": "Judge",
    "비우기": "Clear",
    "설치형 배포 — 설치본·소스를 넘긴다": "Distributed build — you hand over an installer or source",
    "온라인 서비스 — 코드는 넘기지 않는다": "Online service — you do not hand over the code",
    "사내 전용 — 밖에 내보내지 않는다": "Internal only — not released outside",
    "배포 형태를 바꾸면 카피레프트 노출과 점수가 바로 다시 계산됩니다.": "Changing the distribution mode recomputes copyleft exposure and the score at once.",
    "머리글 예 — 패키지, 버전, 라이선스, 용도, 저작권자, 출처. 라이선스는 SPDX 식별자(MIT, Apache-2.0, GPL-3.0-only)로 적는 것이 가장 좋고, 흔한 표기(Apache 2.0, GPLv3)도 알아봅니다. 없는 열은 건너뜁니다.": "Header example — package, version, licence, scope, copyright holder, registry. Write licences as SPDX identifiers (MIT, Apache-2.0, GPL-3.0-only); common forms such as Apache 2.0 or GPLv3 are recognised too. Absent columns are skipped.",
    # ── 02 판정 ──────────────────────────────────────────────────
    "02 — 판정": "02 — Verdict",
    "어느 패키지부터 확인할까": "Which package to review first",
    "점수는 여덟 신호의 합입니다. 점수와 별도로, 이 도구가 보지 못하는 것(실제 배포 방식, 라이선스 원문의 예외 조항, 코드를 어떻게 링크했는지)을 늘 함께 적습니다.": "The score is the sum of eight signals. Apart from the score, the page always says what this check cannot know: how you actually distribute, exceptions written into the licence text, and how the code is linked.",
    "라이선스 정합 점수": "Licence compliance score",
    "높음": "High",
    "보통": "Medium",
    "낮음": "Low",
    "여덟 신호": "Eight signals",
    "발견한 것": "What was found",
    "전체": "All",
    "심각도 필터": "Filter by severity",
    # ── 03 패키지 ────────────────────────────────────────────────
    "03 — 패키지": "03 — Packages",
    "어느 패키지가 가장 위험한가": "Which package carries the most risk",
    "막대 하나가 패키지 하나이고, 길이는 그 패키지의 안전 점수(100에서 위험을 뺀 값)입니다. 80점 아래 패키지는 표시를 붙였습니다. 낮은 것부터 확인하면 배포 전에 걸리는 곳이 가장 빨리 줄어듭니다.": "One bar is one package and its length is that package's safety score (100 minus its risk). Packages under 80 are marked. Working from the lowest clears the blockers fastest.",
    "패키지별 점수": "Score by package",
    "90점 이상": "90 or above",
    "80–90점": "80–90",
    "80점 미만": "under 80",
    "평균": "average",
    "가장 낮은 패키지": "lowest package",
    "라이선스와 의무": "Licences and duties",
    "허용": "Permissive",
    "미확인": "Unknown",
    "계열": "Family",
    "패키지 수": "Packages",
    "배포할 때 할 일": "What to do before release",
    "계열 필터": "Filter by family",
    # ── 04 할 일 ─────────────────────────────────────────────────
    "04 — 할 일": "04 — To do",
    "이번에 고칠 세 가지": "Three things to fix now",
    "점수를 가장 많이 잃은 신호부터 정합니다. 고친 뒤 같은 대장을 다시 넣어 점수와 지적 수가 어떻게 움직이는지 남기세요.": "They start from the signal that lost the most. After fixing, put the same inventory in again and record how the score and the number of findings move.",
    "확인 목록": "Checklist",
    # ── 05 보고서 ────────────────────────────────────────────────
    "05 — 보고서": "05 — Report",
    "숫자에 조건을 붙여": "Put the conditions next to the numbers",
    "문장마다 그 숫자가 나온 조건(행 수, 배포 형태, 적용한 규칙)을 함께 적습니다. 이 보고서는 법률 검토를 대신하지 않고, 배포 전에 확인할 근거만 남깁니다. 고지문 초안은 대장의 저작권자 표기로 만듭니다.": "Every sentence carries the conditions that produced the number — row count, distribution mode, rules applied. This report does not replace legal review; it leaves the evidence to check before release. The notice draft is built from the copyright lines in the inventory.",
    "문장 복사": "Copy sentences",
    "Markdown 저장": "Save Markdown",
    "CSV 저장": "Save CSV",
    "고지문 초안": "Notice draft",
    "인쇄 · PDF": "Print · PDF",
    # ── 06 규칙 ──────────────────────────────────────────────────
    "06 — 규칙": "06 — Rules",
    "무엇을 세고, 무엇은 세지 않는가": "What is counted, and what is not",
    "라이선스는 계열로 읽는다": "A licence is read as a family",
    "표기를 SPDX 식별자로 바꾼 뒤 계열을 나눕니다 — 허용(MIT·Apache-2.0·BSD·ISC), 약한 카피레프트(MPL·EPL·LGPL), 강한 카피레프트(GPL), 네트워크 카피레프트(AGPL), 제한(SSPL·BUSL). “MIT OR Apache-2.0”처럼 고를 수 있는 이중 표기는 덜 제한적인 쪽을 고른 것으로 봅니다.": "The label is converted to its SPDX identifier and sorted into a family — permissive (MIT, Apache-2.0, BSD, ISC), weak copyleft (MPL, EPL, LGPL), strong copyleft (GPL), network copyleft (AGPL) and restricted (SSPL, BUSL). A dual label such as “MIT OR Apache-2.0” is read as choosing the less restrictive option.",
    "의무는 배포 형태에 달려 있다": "The duty depends on how you distribute",
    "강한 카피레프트는 설치본이나 소스를 넘길 때 소스 제공 의무가 문제되고, AGPL은 코드를 넘기지 않고 서비스로만 제공해도 네트워크 이용자에게 소스를 제공해야 하는 것으로 봅니다. 사내 전용은 배포가 아니므로 GPL을 세지 않습니다. 이 판정은 확인이 필요한 지점을 가릴 뿐 위법 여부를 정하지 않습니다.": "Strong copyleft raises the source-offer duty when you hand over an installer or the source, and AGPL is read as reaching users of a service even when no code is shipped. Internal use is not distribution, so GPL is not counted there. This check marks the points to review; it does not decide whether anything is unlawful.",
    "대장은 남지 않는다": "The inventory does not stay",
    "붙여넣은 대장은 브라우저 안에서만 읽고, 판정이 끝나면 아무것도 저장하지 않습니다. 내려받는 보고서·CSV·고지문은 사용자가 직접 저장할 때만 만들어집니다. 표본은 모두 가상 기관의 가상 패키지입니다.": "A pasted inventory is read in the browser only, and nothing is kept once the check ends. The report, CSV and notice are created only when you save them. Every sample is an invented package from an invented institution.",
    "이 도구는 법률 자문이 아닙니다. 라이선스 원문의 예외·특허 조항, 코드를 정적·동적으로 링크한 방식, 실제 배포 경로는 대장으로 알 수 없습니다. 판정이 “확인”이면 확인이 필요한 것이고, “정상”이어도 의무가 없다는 뜻은 아닙니다. 배포 전에 기관의 법무·계약 담당과 라이선스 원문을 함께 보세요.": "This tool is not legal advice. It cannot know the exceptions and patent clauses in a licence, whether the code is linked statically or dynamically, or the actual distribution path. A verdict of “check” means a review is needed, and “ok” does not mean there is no duty. Read the licences with your legal or contracts team before release.",
    # ── 바닥글 ───────────────────────────────────────────────────
    "의존성 대장에서 라이선스 식별자·누락·카피레프트 노출·알려진 충돌·용도 구분·버전 고정·저작권자 고지·중복을 여덟 신호로 판정하고, 확인할 패키지와 고지문 초안을 남기는 정적 페이지입니다. 대장을 저장하거나 어디로 보내지 않습니다.": "A static page that judges a dependency inventory on licence identifiers, missing licences, copyleft exposure, known conflicts, scope, pinned versions, copyright notices and duplicates, and leaves the packages to review plus a notice draft. It neither stores nor sends the inventory.",
    "바닥글 링크": "Footer links",
    "GitHub 저장소": "GitHub repository",
    "사용 안내": "User guide",
    "MIT 라이선스": "MIT licence",
    "판정 기준": "Verdict rules",
    "만든 사람": "Made by",
    "© 2026 송창기 · MIT License · 개인정보 처리 없음(no server)": "© 2026 Song Chang-gi · MIT License · no personal data (no server)",
    "버전": "Version",
    "· 외부 CDN 0 · 정적 페이지": "· no external CDN · static page",
    "이 도구는 브라우저에서 대장을 셉니다. JavaScript를 켜 주세요.": "This tool counts the inventory in your browser. Please turn on JavaScript.",
    # ── 속성 ─────────────────────────────────────────────────────
    "표본 의존성 대장 판정 요약": "Sample inventory verdict summary",
    "여덟 신호 가운데 넷": "Four of the eight signals",
}


def main() -> None:
    (ROOT / "data" / "i18n-ko-en.json").write_text(
        json.dumps(DICT, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    keys = [k for k in DICT if not k.startswith("__")]
    print(f"{len(keys)} keys written")


if __name__ == "__main__":
    main()
