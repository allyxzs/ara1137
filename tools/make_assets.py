#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Both mirror the real page: navy visual field of luminous dots with a
fixation cross, glass cards, big clarity numbers, symptom bars and
the red urgent-sign banner. Deterministic, offline.
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
ASSETS = os.path.join(ROOT, "assets")
os.makedirs(ASSETS, exist_ok=True)

NAVY = (7, 13, 36)
CARD = (16, 28, 70)
EDGE = (56, 120, 190)
TEXT = (230, 239, 255)
MUTED = (143, 163, 217)
CYAN = (125, 211, 252)
SKY = (56, 189, 248)
YELLOW = (250, 204, 21)
RED = (251, 77, 109)

FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"


def font(path, size):
    return ImageFont.truetype(path, size)


def base(w=1280, h=800):
    img = Image.new("RGB", (w, h), NAVY)
    d = ImageDraw.Draw(img, "RGBA")
    for cx, cy, r, col in [(150, -60, 520, (56, 189, 248, 46)),
                           (1240, 60, 480, (139, 92, 246, 42)),
                           (640, 880, 520, (14, 116, 233, 36))]:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col)
    return img, d


def card(d, box):
    d.rounded_rectangle(box, radius=24, fill=CARD + (225,), outline=EDGE + (140,), width=2)


def field(d, cx, cy, r, brightness, phase=0.0):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(10, 23, 63, 255),
              outline=SKY + (220,), width=3)
    n = 13
    for i in range(n):
        for j in range(n):
            x = cx - r + (i + 0.5) / n * 2 * r
            y = cy - r + (j + 0.5) / n * 2 * r
            dist = math.hypot(x - cx, y - cy) / r
            if dist > 0.94:
                continue
            wave = 0.55 + 0.45 * math.sin((i * 7 + j * 13) % 9 + phase)
            a = max(0.10, min(1.0, brightness * wave * (1 - dist * 0.55)))
            s = 2.5 + a * 6.5
            d.ellipse([x - s - 5, y - s - 5, x + s + 5, y + s + 5],
                      fill=(125, 211, 252, int(50 * a)))
            d.ellipse([x - s, y - s, x + s, y + s],
                      fill=(186, 230, 253, int(70 + 185 * a)))
    d.line([cx, cy - 16, cx, cy + 16], fill=YELLOW, width=4)
    d.line([cx - 16, cy, cx + 16, cy], fill=YELLOW, width=4)


def header(d):
    d.rounded_rectangle([48, 36, 112, 100], radius=16, fill=(10, 23, 63, 255),
                        outline=SKY + (200,), width=2)
    field(d, 80, 68, 26, 0.45)
    d.text((132, 40), "ARA 1137 · Vision Diary", font=font(FB, 40), fill=TEXT)
    d.text((134, 90), "How your vision feels, day by day — local & private",
           font=font(FR, 21), fill=MUTED)
    for i, lang in enumerate(["EN", "PT", "ES"]):
        x = 1030 + i * 74
        on = lang == "EN"
        d.rounded_rectangle([x, 44, x + 62, 86], radius=21,
                            fill=SKY if on else (15, 28, 66, 255),
                            outline=EDGE + (160,), width=2)
        d.text((x + 31, 65), lang, font=font(FB, 19),
               fill=(4, 18, 46) if on else MUTED, anchor="mm")


def scene(brightness=0.75, phase=0.0, reveal=1.0):
    img, d = base()
    header(d)
    card(d, [48, 140, 520, 640])
    field(d, 284, 380, 205, brightness, phase)
    d.text((284, 612), "Your visual field, as a field of light",
           font=font(FR, 19), fill=MUTED, anchor="mm")
    card(d, [548, 140, 1232, 640])
    nums = [("7.54", "AVERAGE CLARITY"), ("-1.35", "TREND"), ("14", "ENTRIES")]
    for i, (v, k) in enumerate(nums):
        x = 592 + i * 218
        d.text((x, 176), v, font=font(FB, 62), fill=CYAN)
        d.text((x + 2, 252), k, font=font(FB, 15), fill=MUTED)
    d.text((592, 302), "Period: 2026-12-01 → 2026-12-14", font=font(FR, 22), fill=TEXT)
    d.text((592, 340), "Trend: 8.21 → 6.86 (declining)", font=font(FR, 22), fill=TEXT)
    d.text((592, 378), "Screen: 7.29h/day · ≥8h days clarity 7.00 · <8h days 7.94",
           font=font(FR, 20), fill=MUTED)
    bars = [("Dryness", 28.6), ("Blur", 21.4), ("Eye strain", 21.4), ("Headache", 21.4)]
    for i, (label, pct) in enumerate(bars):
        y = 428 + i * 34
        d.text((592, y), label, font=font(FR, 19), fill=TEXT)
        d.rounded_rectangle([740, y + 3, 1080, y + 19], radius=8, fill=(30, 48, 102, 255))
        w = int(340 * pct / 100 * reveal)
        if w > 12:
            d.rounded_rectangle([740, y + 3, 740 + w, y + 19], radius=8, fill=SKY)
        d.text((1096, y), f"{pct:.1f}%", font=font(FB, 18), fill=CYAN)
    d.rounded_rectangle([48, 664, 1232, 748], radius=18, fill=(90, 8, 32, 235),
                        outline=RED + (230,), width=2)
    d.text((76, 682), "⚠ Urgent signs: 2026-12-14 (left) — flashes + floaters",
           font=font(FB, 23), fill=(254, 205, 211))
    d.text((76, 714), "Seek urgent eye care now — do not wait for a routine appointment.",
           font=font(FR, 20), fill=(254, 205, 211))
    return img


def main():
    scene().save(os.path.join(ASSETS, "print.png"))
    frames = []
    for step in range(18):
        t = step / 17
        frames.append(scene(brightness=0.35 + 0.5 * t, phase=step * 0.55,
                            reveal=min(1.0, t * 1.4)).resize((960, 600)).convert("P", palette=Image.ADAPTIVE, colors=160))
    frames[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=110, loop=0)
    print("wrote assets/print.png and assets/demo.gif")


if __name__ == "__main__":
    main()
