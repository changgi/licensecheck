import { describe, it, expect } from "vitest";
import {
  analyze, parseCsvLine, parseTable, normalizeLicense, scopeOf, versionPinned, sourcePinned,
  noticeText, toCsv, gradeOf, AXES, LICENSES, CONFLICTS, MODES, VERSION,
} from "../assets/licensecheck.js";
import { SAMPLE_BAD_KO, SAMPLE_CLEAN_KO, SAMPLE_BAD_EN, SAMPLE_CLEAN_EN } from "../data/samples.js";

const run = (t, mode = "install") => analyze(t, { mode });

describe("CSV 읽기", () => {
  it("쉼표·따옴표를 읽는다", () => {
    expect(parseCsvLine('"hb-ui-kit",3.2.1,"MIT, ISC"', ",")).toEqual(["hb-ui-kit", "3.2.1", "MIT, ISC"]);
  });
  it("탭을 알아본다", () => {
    const t = parseTable("패키지\t버전\t라이선스\nreact\t18.3.1\tMIT");
    expect(t.delim).toBe("\t");
    expect(t.rows[0].pkg).toBe("react");
  });
  it("머리글 없으면 header 오류", () => {
    expect(parseTable("a,b,c\n1,2,3").error).toBe("header");
  });
  it("빈 입력은 empty", () => {
    expect(parseTable("   ").error).toBe("empty");
  });
  it("영문 머리글도 읽는다", () => {
    const t = parseTable("package,version,license,scope\nvue,3.4.0,MIT,runtime");
    expect(t.rows[0].licenseRaw).toBe("MIT");
    expect(t.rows[0].scopeRaw).toBe("runtime");
  });
});

describe("라이선스 읽기", () => {
  it("SPDX 식별자", () => {
    expect(normalizeLicense("MIT").info.family).toBe("permissive");
    expect(normalizeLicense("Apache-2.0").info.family).toBe("permissive");
    expect(normalizeLicense("GPL-3.0-only").info.family).toBe("strong");
    expect(normalizeLicense("AGPL-3.0").id).toBe("AGPL-3.0-only");
  });
  it("흔한 표기를 바꾼다", () => {
    expect(normalizeLicense("Apache 2.0").id).toBe("Apache-2.0");
    expect(normalizeLicense("GPLv3").id).toBe("GPL-3.0-only");
    expect(normalizeLicense("BSD").id).toBe("BSD-3-Clause");
    expect(normalizeLicense("gpl-2.0").id).toBe("GPL-2.0-only");
  });
  it("이중 표기는 덜 제한적인 쪽", () => {
    const dual = normalizeLicense("GPL-3.0-only OR MIT");
    expect(dual.ok).toBe(true);
    expect(dual.chosen).toBe("MIT");
    expect(dual.info.family).toBe("permissive");
  });
  it("빈 값과 none", () => {
    expect(normalizeLicense("").reason).toBe("blank");
    expect(normalizeLicense("UNLICENSED").reason).toBe("none");
    expect(normalizeLicense("none").reason).toBe("none");
  });
  it("모르는 표기", () => {
    expect(normalizeLicense("Custom").reason).toBe("unknown");
    expect(normalizeLicense("SEE LICENSE IN LICENSE").reason).toBe("unknown");
  });
  it("계열 표가 여섯 가지를 담는다", () => {
    const fams = new Set(Object.values(LICENSES).map((x) => x.family));
    expect(fams).toEqual(new Set(["permissive", "public", "weak", "strong", "network", "restricted"]));
  });
});

describe("용도·버전·출처", () => {
  it("런타임과 개발", () => {
    expect(scopeOf("런타임").key).toBe("runtime");
    expect(scopeOf("dev").key).toBe("dev");
    expect(scopeOf("개발").key).toBe("dev");
    expect(scopeOf("test").key).toBe("dev");
    expect(scopeOf("").known).toBe(false);
  });
  it("고정된 버전과 아닌 것", () => {
    expect(versionPinned("3.2.1")).toBe(true);
    expect(versionPinned("^3.2.1")).toBe(false);
    expect(versionPinned("~1.0.0")).toBe(false);
    expect(versionPinned("latest")).toBe(false);
    expect(versionPinned("*")).toBe(false);
    expect(versionPinned("")).toBe(false);
  });
  it("레지스트리와 저장소", () => {
    expect(sourcePinned("npm")).toBe(true);
    expect(sourcePinned("")).toBe(true);
    expect(sourcePinned("git+https://x/y.git")).toBe(false);
    expect(sourcePinned("file:../lib")).toBe(false);
  });
});

describe("표본 판정", () => {
  it("손볼 대장은 72.5 C (설치형)", () => {
    const r = run(SAMPLE_BAD_KO);
    expect(r.ok).toBe(true);
    expect(r.score).toBe(72.5);
    expect(r.grade).toBe("C");
    expect(r.stats.rows).toBe(16);
    expect(r.stats.runtime).toBe(13);
    expect(r.stats.dev).toBe(3);
    expect(r.stats.known).toBe(9);
    expect(r.stats.copyleftUnits).toBe(4);
    expect(r.stats.conflicts).toBe(2);
    expect(r.stats.findings).toBe(11);
    expect(r.stats.highCount).toBe(6);
  });
  it("같은 대장, 온라인 서비스는 76.4 B", () => {
    const r = run(SAMPLE_BAD_KO, "online");
    expect(r.score).toBe(76.4);
    expect(r.grade).toBe("B");
    expect(r.axes.copyleft).toBe(17.7);
  });
  it("사내 전용은 GPL을 세지 않는다", () => {
    const r = run(SAMPLE_BAD_KO, "internal");
    expect(r.axes.copyleft).toBeGreaterThan(run(SAMPLE_BAD_KO, "online").axes.copyleft);
  });
  it("영문 표본도 같은 점수", () => {
    expect(run(SAMPLE_BAD_EN).score).toBe(72.5);
  });
  it("갖춘 대장은 100.0 A+", () => {
    const r = run(SAMPLE_CLEAN_KO);
    expect(r.score).toBe(100);
    expect(r.grade).toBe("A+");
    expect(r.findings).toHaveLength(0);
    expect(r.stats.copyleftUnits).toBe(0);
  });
  it("영문 갖춘 대장도 100.0", () => {
    expect(run(SAMPLE_CLEAN_EN).score).toBe(100);
  });
  it("여덟 축의 합이 점수", () => {
    const r = run(SAMPLE_BAD_KO);
    const sum = AXES.reduce((s, a) => s + r.axes[a.key], 0);
    expect(Math.round(sum * 10) / 10).toBe(r.score);
    expect(AXES.reduce((s, a) => s + a.max, 0)).toBe(100);
  });
  it("카피레프트·충돌·누락·고정을 모두 찾는다", () => {
    const codes = run(SAMPLE_BAD_KO).findings.map((f) => f.code);
    for (const c of ["license_unknown", "license_missing", "copyleft_network", "copyleft_strong", "license_restricted", "license_conflict", "scope_missing", "version_unpinned", "source_unpinned", "notice_missing", "dup_version"]) {
      expect(codes).toContain(c);
    }
  });
  it("개발 전용 GPL은 카피레프트로 세지 않는다", () => {
    const r = run(SAMPLE_BAD_KO);
    const strong = r.findings.find((f) => f.code === "copyleft_strong");
    expect(strong.rows).not.toContain(14);
  });
  it("가장 위험한 패키지는 signer-core", () => {
    const r = run(SAMPLE_BAD_KO);
    expect(r.stats.worst.pkg).toBe("signer-core");
    expect(r.stats.worst.i).toBe(5);
  });
  it("알려진 충돌 표가 세 쌍", () => {
    expect(CONFLICTS).toHaveLength(3);
    expect(MODES.map((m) => m.key)).toEqual(["install", "online", "internal"]);
  });
  it("등급 경계", () => {
    expect(gradeOf(100)).toBe("A+");
    expect(gradeOf(85)).toBe("A");
    expect(gradeOf(75)).toBe("B");
    expect(gradeOf(60)).toBe("C");
    expect(gradeOf(59.9)).toBe("D");
  });
});

describe("내보내기", () => {
  it("고지문은 라이선스별로 묶는다", () => {
    const n = noticeText(run(SAMPLE_CLEAN_KO), "ko");
    expect(n).toContain("제3자 소프트웨어 고지");
    expect(n).toContain("[MIT]");
    expect(n).toContain("hb-ui-kit 3.2.1");
    expect(n).toContain("한빛소프트");
  });
  it("확인 필요 항목을 고지문 끝에 남긴다", () => {
    const n = noticeText(run(SAMPLE_BAD_KO), "en");
    expect(n).toContain("Unresolved licences");
    expect(n).toContain("map-tile");
  });
  it("CSV는 머리글 + 행 수만큼", () => {
    const lines = toCsv(run(SAMPLE_BAD_KO)).trim().split("\n");
    expect(lines).toHaveLength(17);
    expect(lines[0]).toContain("라이선스");
  });
  it("버전 형식", () => {
    expect(VERSION).toMatch(/^\d+\.\d+\.\d+$/);
  });
});
