"""Create a small, one-page PDF résumé using only Python's standard library."""
from pathlib import Path
import unicodedata

OUT = Path(__file__).resolve().parents[1] / "public" / "Frederic-Idowu-Resume.pdf"
OUT.parent.mkdir(parents=True, exist_ok=True)
PAGE_W, PAGE_H = 595, 842
ops = []

def color(r, g, b):
    return f"{r:.3f} {g:.3f} {b:.3f}"

def ascii_text(s):
    s = s.replace("’", "'").replace("–", "-").replace("—", "-").replace("·", "|").replace("↗", ">")
    return unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode("ascii")

def txt(x, y, text, size=9, font="F1", rgb=(.10,.12,.10)):
    safe = ascii_text(text).replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
    ops.append(f"BT /{font} {size} Tf {color(*rgb)} rg 1 0 0 1 {x:.1f} {y:.1f} Tm ({safe}) Tj ET")

def line(x1, y1, x2, y2, rgb=(.75,.77,.72), width=.55):
    ops.append(f"q {color(*rgb)} RG {width} w {x1} {y1} m {x2} {y2} l S Q")

def rect(x, y, w, h, rgb):
    ops.append(f"q {color(*rgb)} rg {x} {y} {w} {h} re f Q")

def section(x, y, title):
    txt(x, y, title.upper(), 7.2, "F2", (.16,.31,.24))
    line(x, y-7, x+155, y-7, (.78,.79,.73), .6)

# Editorial header and left-side keyline.
rect(0, 660, PAGE_W, 182, (.13,.29,.22))
rect(44, 681, 3, 119, (.84,.91,.52))
txt(59, 793, "FREDERIC IDOWU", 34, "F2", (.95,.95,.89))
txt(60, 767, "BRAND & VISUAL DESIGNER  /  CREATIVE LEAD", 9.2, "F1", (.82,.86,.77))
txt(60, 730, "I build clear, feeling-led visual worlds for ambitious people and ideas.", 11, "F1", (.95,.95,.89))
txt(60, 713, "Brand identity, campaigns and cultural stories, shaped with clarity and made to travel.", 9, "F1", (.82,.86,.77))
txt(60, 682, "LAGOS, NIGERIA  |  fredericidowu@gmail.com  |  linkedin.com/in/fredericidowu", 8, "F1", (.95,.95,.89))

left, right = 54, 388
section(left, 631, "Selected projects")

def entry(y, title, meta, lines):
    txt(left, y, title, 10.2, "F2", (.12,.14,.12))
    txt(left, y-13, meta, 7.2, "F1", (.28,.36,.29))
    yy = y-29
    for line_text in lines:
        txt(left, yy, line_text, 8, "F1", (.33,.35,.32))
        yy -= 11
    return yy-9

y = entry(605, "Afri'Talent Bootcamp", "2025  |  Design Director, per source portfolio", ["Bilingual identity system across programme, campaign and event", "touchpoints for a twelve-country talent initiative."])
y = entry(y, "Reimagining Hope Residency", "2025 programme  |  Public programme and Open Studio", ["Six-week Lagos residency culminating in an Open Studio and a", "62-page publication; individual design credit under review."])
y = entry(y, "The Disruptor's Framework", "2020  |  Cover and book layout", ["Published summit compilation. Cover and layout credit names", "Frederic Idowu / Bels Multimedia."])
y = entry(y, "Moov", "Brand concept  |  Fitness and nutrition", ["Inclusive direction for a brand built around progress and", "vitality. Project-specific artwork and results to be confirmed."])

section(right, 631, "Practice")
for i, line_text in enumerate(["Brand identity", "Visual systems", "Art direction", "Campaigns", "Editorial design", "Motion & content", "Print production", "EN / FR design"]):
    txt(right, 605 - i*20, line_text, 8.5, "F1", (.28,.31,.28))

section(right, 421, "Experience")
txt(right, 395, "AFROANGLE EXPEDITION", 8.4, "F2")
txt(right, 381, "Communications & Media", 7.8, "F1", (.30,.33,.29))
txt(right, 369, "Technology Director", 7.8, "F1", (.30,.33,.29))
txt(right, 356, "Dec 2025 - present", 7.2, "F1", (.24,.39,.28))
txt(right, 331, "TIKERA AFRICA", 8.4, "F2")
txt(right, 317, "Senior Graphics Designer", 7.8, "F1", (.30,.33,.29))
txt(right, 305, "| Design Lead", 7.8, "F1", (.30,.33,.29))
txt(right, 292, "Feb - Oct 2025", 7.2, "F1", (.24,.39,.28))

section(right, 276, "Tools")
for i, line_text in enumerate(["Illustrator", "Photoshop", "InDesign", "After Effects", "Premiere Pro", "DaVinci Resolve", "Canva"]):
    txt(right, 251 - i*17, line_text, 8.1, "F1", (.28,.31,.28))

# Keep the date/source caveat legible and discreet. No disputed degree or language claims.
line(left, 141, PAGE_W-48, 141, (.78,.79,.73), .6)
txt(left, 124, "Independent creative practice  |  Lagos-based, working across borders", 8.1, "F2", (.16,.31,.24))
txt(left, 108, "Résumé details follow the supplied portfolio and profile. Project-specific role and image credits", 7, "F1", (.42,.43,.39))
txt(left, 97, "are being reconciled against original archive files; no unverified metrics are attributed to design.", 7, "F1", (.42,.43,.39))
txt(left, 53, "FREDERIC IDOWU  /  SELECTED EXPERIENCE", 7, "F1", (.49,.51,.47))
txt(PAGE_W-92, 53, "2026", 7, "F1", (.49,.51,.47))

content = "\n".join(ops).encode("latin-1")
objects = [
    b"<< /Type /Catalog /Pages 2 0 R >>",
    b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {PAGE_W} {PAGE_H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>".encode(),
    b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    f"<< /Length {len(content)} >>\nstream\n".encode() + content + b"\nendstream",
]
pdf = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
offsets = [0]
for i, obj in enumerate(objects, 1):
    offsets.append(len(pdf))
    pdf.extend(f"{i} 0 obj\n".encode() + obj + b"\nendobj\n")
xref = len(pdf)
pdf.extend(f"xref\n0 {len(objects)+1}\n0000000000 65535 f \n".encode())
for offset in offsets[1:]:
    pdf.extend(f"{offset:010d} 00000 n \n".encode())
pdf.extend(f"trailer\n<< /Size {len(objects)+1} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode())
OUT.write_bytes(pdf)
print(f"Wrote {OUT} ({len(pdf):,} bytes)")
