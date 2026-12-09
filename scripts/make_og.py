#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Licensecheck 아이콘·공유 카드(og.png 1200×630)를 만든다. 화면과 같은 팔레트, Pillow 만 사용.

실행: python3 scripts/make_og.py
"""
from __future__ import annotations

import pathlib

from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"

FONT_SANS = ["/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf", "/usr/share/fonts/truetype/nanum/NanumGothic.ttf"]
FONT_SANS_B = ["/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Bold.otf", "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf", "/usr/share/fonts/truetype/nanum/NanumGothicBold.ttf"]
FONT_SERIF_B = ["/usr/share/fonts/pickle-hwp/NotoSerifCJKkr-Bold.otf", "/usr/share/fonts/pickle-hwp/NotoSerifCJKkr-Regular.otf", "/usr/share/fonts/truetype/nanum/NanumMyeongjoBold.ttf"]
FONT_MONO = ["/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"]

PAPER = (245, 242, 233)
CARD = (255, 253, 247)
INK = (22, 29, 47)
INK2 = (42, 51, 71)
MUT = (74, 83, 102)
FAINT = (95, 89, 76)
RULE = (215, 210, 196)
NAVY = (34, 48, 77)
SIGNAL = (161, 63, 38)
GREEN = (28, 92, 70)
AMBER = (125, 98, 8)
TRACK = (231, 226, 212)


def _font(paths, size):
    for p in paths:
        if pathlib.Path(p).exists():
            try:
                return ImageFont.truetype(p, size)
            except OSError:
                continue
    return ImageFont.load_default()


def sans(size):
    return _font(FONT_SANS, size)


def sans_b(size):
    return _font(FONT_SANS_B, size)


def serif_b(size):
    return _font(FONT_SERIF_B, size)


def mono(size):
    return _font(FONT_MONO, size)


SVG = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Licensecheck">\n'
    '<rect width="64" height="64" rx="13" fill="#22304d"/>\n'
    '<path d="M32 7l19 7v13c0 12-8 20-19 24-11-4-19-12-19-24V14l19-7z" fill="#f6f3e9"/>\n'
    '<path d="M23 32l6 6 12-13" fill="none" stroke="#1c5c46" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>\n'
    '<circle cx="49" cy="47" r="7" fill="#a13f26"/>\n'
    '<path d="M46.4 47l1.9 1.9 3.3-3.6" stroke="#f6f3e9" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>\n'
    "</svg>\n"
)


def icons() -> None:
    (ASSETS / "favicon.svg").write_text(SVG, encoding="utf-8")
    for size, name in [(32, "favicon-32.png"), (180, "apple-touch-icon.png"), (192, "icon-192.png"), (512, "icon-512.png")]:
        img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        s = size / 64
        d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 13 / 64), fill=NAVY)
        d.polygon([(32 * s, 7 * s), (51 * s, 14 * s), (51 * s, 27 * s), (32 * s, 51 * s), (13 * s, 27 * s), (13 * s, 14 * s)], fill=(246, 243, 233))
        d.line([(23 * s, 32 * s), (29 * s, 38 * s), (41 * s, 25 * s)], fill=(28, 92, 70), width=max(1, int(4 * s)), joint="curve")
        d.ellipse([42 * s, 40 * s, 56 * s, 54 * s], fill=SIGNAL)
        img.save(ASSETS / name)


def og_card() -> None:
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)
    for x in range(0, W, 40):
        d.line([x, 0, x, H], fill=(238, 234, 224), width=1)
    for y in range(0, H, 40):
        d.line([0, y, W, y], fill=(238, 234, 224), width=1)
    d.rectangle([0, 0, W, 10], fill=NAVY)

    d.rounded_rectangle([64, 54, 118, 108], radius=12, fill=NAVY)
    d.polygon([(91, 62), (107, 67), (107, 77), (91, 100), (75, 77), (75, 67)], fill=(246, 243, 233))
    d.line([(84, 80), (89, 85), (99, 74)], fill=(28, 92, 70), width=4)
    d.ellipse([100, 84, 116, 100], fill=SIGNAL)
    d.text((136, 50), "Licensecheck", font=serif_b(40), fill=INK)
    d.text((138, 106), "의존성 라이선스 판정 · licence check", font=sans(17), fill=MUT)

    d.text((64, 168), "이 저장소는", font=serif_b(52), fill=INK)
    d.text((64, 234), "의무를 지켰는가", font=serif_b(52), fill=INK)
    d.text((64, 330), "라이선스 식별자·카피레프트·충돌·고지를 여덟 신호로", font=sans(22), fill=INK2)
    d.text((64, 366), "판정하고, 배포 전에 확인할 패키지와 고지문을 남깁니다.", font=sans(22), fill=INK2)

    d.rounded_rectangle([742, 128, 1142, 512], radius=18, fill=CARD, outline=RULE, width=2)
    d.text((770, 152), "표본 · 한빛공원 기록포털 16건", font=sans_b(19), fill=INK)
    d.rounded_rectangle([770, 188, 846, 266], radius=12, fill=(245, 237, 214), outline=AMBER, width=2)
    d.text((794, 206), "C", font=serif_b(40), fill=AMBER)
    d.text((866, 196), "72.5", font=serif_b(50), fill=NAVY)
    d.text((1004, 224), "/ 100", font=mono(21), fill=FAINT)

    bars = [(1, 0.72, "mid"), (2, 0.96, "ok"), (3, 0.55, "bad"), (4, 0.40, "bad"),
            (5, 0.57, "bad"), (6, 0.48, "bad"), (7, 0.66, "mid"), (8, 0.62, "mid"),
            (9, 0.52, "bad"), (10, 0.78, "mid"), (11, 0.94, "ok"), (12, 0.86, "ok"),
            (13, 0.44, "bad"), (14, 0.70, "mid"), (15, 0.80, "mid"), (16, 0.58, "bad")]
    y = 288
    for num, ratio, kind in bars:
        d.text((770, y - 1), f"{num:02d}", font=mono(12), fill=MUT)
        L, R = 806, 1108
        d.rounded_rectangle([L, y, R, y + 8], radius=4, fill=TRACK)
        col = SIGNAL if kind == "bad" else AMBER if kind == "mid" else GREEN
        d.rounded_rectangle([L, y, L + int((R - L) * min(1, ratio)), y + 8], radius=4, fill=col)
        y += 13
    d.text((770, 486), "카피레프트 13.8/20 · 지적 11건 · 고지 8/16", font=sans(15), fill=MUT)
    d.text((64, 536), "changgi.github.io/licensecheck · MIT · no server", font=mono(19), fill=MUT)
    img.save(ROOT / "og.png")


if __name__ == "__main__":
    icons()
    og_card()
    print("icons + og.png written")
