"""
Extract the 52 Wisdom of the Oracle cards (images and structured Spanish texts)
from ORACULO-DE-LA-SABIDURIA-·-version-1.pdf into:
  - public/cards/1.png .. 52.png
  - src/data/cards.json
"""

from __future__ import annotations

import io
import json
import os
import re
from pathlib import Path

import pymupdf
from PIL import Image, ImageDraw

ROOT_DIR = Path(__file__).resolve().parent.parent
PDF_PATH = ROOT_DIR / "ORACULO-DE-LA-SABIDURIA-·-version-1.pdf"
CARDS_IMG_DIR = ROOT_DIR / "public" / "cards"
CARDS_JSON_PATH = ROOT_DIR / "src" / "data" / "cards.json"

HEADING_PATTERNS = [
    ("essentialMeanings", r"significados?\s+esencial(?:es)?\s*:"),
    ("oracleMessage", r"(?:el\s+)?mensaje\s+de(?:l)?\s+(?:or[áa]culo|oracle)\s*:"),
    (
        "relationshipMessage",
        r"(?:el\s+)?(?:mensaje|significado)\s+de\s+(?:la\s+|las\s+)?relaci[oó]n(?:es)?\s*:",
    ),
    (
        "prosperityMessage",
        r"(?:mensaje\s+de\s+prosperidad|el\s+significado\s+del\s+[ée]xito)\s*:",
    ),
    (
        "protectionMessage",
        r"(?:el\s+)?(?:mensaje|significado)\s+de\s+(?:la\s+)?protecci[oó]n\s*:",
    ),
]


def clean_text(raw: str) -> str:
    """Normalize line-wrapped PDF text while keeping paragraph structure clean."""
    # Normalize non-breaking spaces and strip trailing spaces per line
    text = raw.replace("\xa0", " ").replace("\r\n", "\n").replace("\r", "\n")
    # Split on blank lines to preserve real paragraph breaks
    raw_paragraphs = re.split(r"\n\s*\n+", text.strip())
    cleaned_paragraphs = []
    for para in raw_paragraphs:
        lines = [line.strip() for line in para.splitlines() if line.strip()]
        if not lines:
            continue
        joined = " ".join(lines)
        joined = re.sub(r"\s{2,}", " ", joined).strip()
        cleaned_paragraphs.append(joined)
    return "\n\n".join(cleaned_paragraphs)


def extract_clean_card_image(doc: pymupdf.Document, xref: int, out_path: Path) -> tuple[int, int]:
    """Extract embedded card image and apply a clean anti-aliased rounded mask."""
    pix = pymupdf.Pixmap(doc, xref)
    if pix.n - pix.alpha > 3:
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    im = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGBA")

    w, h = im.size
    # Render mask at 4x resolution for crisp anti-aliased rounded corners
    scale = 4
    inset = int(round(w * 0.004))  # subtle 2px trim on 544px removes corner artifacts
    radius = int(round(w * 0.045))
    mask_hi = Image.new("L", (w * scale, h * scale), 0)
    draw = ImageDraw.Draw(mask_hi)
    draw.rounded_rectangle(
        [
            inset * scale,
            inset * scale,
            (w - inset) * scale - 1,
            (h - inset) * scale - 1,
        ],
        radius=radius * scale,
        fill=255,
    )
    mask = mask_hi.resize((w, h), Image.Resampling.LANCZOS)

    # Combine with existing alpha if any
    existing_alpha = im.getchannel("A")
    final_alpha = Image.composite(mask, Image.new("L", (w, h), 0), existing_alpha)
    im.putalpha(final_alpha)
    im.save(out_path, format="PNG", optimize=True)
    return w, h


def parse_cards(doc: pymupdf.Document) -> list[dict]:
    """Group pages 7..71 into 52 cards and extract images + 5 text sections."""
    CARDS_IMG_DIR.mkdir(parents=True, exist_ok=True)
    CARDS_JSON_PATH.parent.mkdir(parents=True, exist_ok=True)

    grouped: list[dict] = []
    current: dict | None = None

    # Card pages start at page index 6 (page 7) and end at page index 70 (page 71)
    for pno in range(6, 71):
        page = doc[pno]
        txt = page.get_text("text")
        lines = txt.splitlines()

        header_match = None
        for idx, line in enumerate(lines[:5]):
            s = line.strip()
            mm = re.match(r"^(\d+)\s*\.\s*-\s*(.+)$", s)
            if mm:
                header_match = (idx, int(mm.group(1)), mm.group(2).strip())
                break

        if header_match:
            if current is not None:
                grouped.append(current)
            idx, cid, cname = header_match
            imgs = page.get_image_info(xrefs=True)
            if len(imgs) != 1:
                raise RuntimeError(f"Card {cid} on page {pno + 1} has {len(imgs)} images (expected 1)")
            current = {
                "id": cid,
                "name": cname,
                "xref": imgs[0]["xref"],
                "raw_text": "\n".join(lines[idx + 1 :]),
            }
        else:
            if current is None:
                raise RuntimeError(f"Unexpected continuation text before card 1 on page {pno + 1}")
            current["raw_text"] += "\n" + txt

    if current is not None:
        grouped.append(current)

    if len(grouped) != 52:
        raise RuntimeError(f"Expected 52 cards, found {len(grouped)}")

    cards_out: list[dict] = []
    for entry in grouped:
        cid = entry["id"]
        raw = entry["raw_text"]

        matches = []
        for field_key, pattern in HEADING_PATTERNS:
            found = list(re.finditer(pattern, raw, re.IGNORECASE))
            if len(found) != 1:
                raise RuntimeError(
                    f"Card {cid} ({entry['name']}): expected 1 match for {field_key}, found {len(found)}"
                )
            matches.append((found[0].start(), found[0].end(), field_key))

        matches.sort(key=lambda x: x[0])
        fields: dict[str, str] = {}
        for i, (_, end_pos, field_key) in enumerate(matches):
            next_start = matches[i + 1][0] if i + 1 < len(matches) else len(raw)
            section_text = clean_text(raw[end_pos:next_start])
            if not section_text:
                raise RuntimeError(f"Card {cid}: empty text for {field_key}")
            fields[field_key] = section_text

        img_filename = f"{cid}.png"
        img_out_path = CARDS_IMG_DIR / img_filename
        w, h = extract_clean_card_image(doc, entry["xref"], img_out_path)

        cards_out.append(
            {
                "id": cid,
                "name": entry["name"],
                "image": f"/cards/{img_filename}",
                "essentialMeanings": fields["essentialMeanings"],
                "oracleMessage": fields["oracleMessage"],
                "relationshipMessage": fields["relationshipMessage"],
                "prosperityMessage": fields["prosperityMessage"],
                "protectionMessage": fields["protectionMessage"],
                "dimensions": {"width": w, "height": h},
            }
        )

    return cards_out


def main() -> None:
    if not PDF_PATH.exists():
        raise FileNotFoundError(f"PDF not found at {PDF_PATH}")
    doc = pymupdf.open(PDF_PATH)
    cards = parse_cards(doc)

    # Remove auxiliary dimensions field before saving final schema requested by user
    final_cards = [
        {
            "id": c["id"],
            "name": c["name"],
            "image": c["image"],
            "essentialMeanings": c["essentialMeanings"],
            "oracleMessage": c["oracleMessage"],
            "relationshipMessage": c["relationshipMessage"],
            "prosperityMessage": c["prosperityMessage"],
            "protectionMessage": c["protectionMessage"],
        }
        for c in cards
    ]

    with open(CARDS_JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(final_cards, f, ensure_ascii=False, indent=2)

    print(f"Successfully extracted {len(final_cards)} cards to {CARDS_JSON_PATH}")
    print(f"Saved {len(final_cards)} PNG images to {CARDS_IMG_DIR}")


if __name__ == "__main__":
    main()
