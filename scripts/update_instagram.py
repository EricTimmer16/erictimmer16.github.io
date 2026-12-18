#!/usr/bin/env python3
"""Holt Erics neuste Instagram-Beiträge über Behold (behold.so) und legt sie auf der Webseite ab.

Behold verbindet sich mit dem Instagram-Konto @ericsskf und stellt einen JSON-Feed bereit.
Dieses Skript lädt den Feed jede Stunde (GitHub Action .github/workflows/instagram.yml),
speichert die Bilder in images/instagram/ und die Angaben in assets/instagram.json.
Die Webseite lädt dadurch nichts direkt von Instagram oder Behold.

Feed-Adresse: unten bei FEED_URL eintragen (aus Behold: Feed → «JSON» → Feed URL).
Ist FEED_URL leer oder schlägt etwas fehl, bleibt die Seite unverändert.

Reels für den Bereich «Film» auf der Startseite: Jedes Reel, das im Feed auftaucht, wird
unter «reels» gemerkt (die neusten MAX_REELS bleiben, auch wenn das Reel später aus dem Feed
rutscht). Bilder dazu liegen in images/reels/. Ein Reel kann von Hand einen Titel bekommen
(«title» mit de/en/fr), der bleibt erhalten. Ohne Titel zeigt die Seite die erste Zeile der
Instagram-Beschreibung. Damit Reels im Feed auftauchen, muss in Behold beim Feed unter
«Allowed post types» auch «Reels» (und «Videos») angehakt sein.
"""
import json, pathlib, re, sys, time, urllib.request

FEED_URL = "https://feeds.behold.so/pvzxmjA1UwxrMH4jIfBY"  # Behold-Feed «Webseite erictimmer.ch»
MAX_POSTS = 6
MAX_REELS = 6

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "instagram.json"
IMG = ROOT / "images" / "instagram"
REELS = ROOT / "images" / "reels"


def get(url, binary=False):
    last = None
    for i in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; erictimmer.ch instagram sync)"})
            with urllib.request.urlopen(req, timeout=40) as r:
                data = r.read()
                return data if binary else data.decode("utf-8", "replace")
        except Exception as e:  # noqa: BLE001
            last = e
            time.sleep(5 * (i + 1))
    raise SystemExit(f"Nicht erreichbar: {url} ({last})")


def pick_size(p):
    sizes = p.get("sizes") or {}
    for k in ("medium", "large", "small", "full"):
        s = sizes.get(k) or {}
        if s.get("mediaUrl"):
            return s["mediaUrl"], s.get("width"), s.get("height")
    url = p.get("thumbnailUrl") if p.get("mediaType") == "VIDEO" else p.get("mediaUrl")
    return url, None, None


def short_title(caption):
    """Erste Zeile der Beschreibung, ohne Emojis, Hashtags und Erwähnungen, höchstens ca. 48 Zeichen."""
    line = next((l for l in caption.splitlines() if l.strip()), "")
    line = re.sub(r"[#@][\w.]+", "", line)
    line = "".join(ch if ord(ch) < 0x2190 or 0x2E80 <= ord(ch) < 0x1F000 else "\n" for ch in line)
    line = next((l for l in re.split(r"\n|(?<=[.!?])\s", line) if l.strip(" -–|·:")), "")
    line = re.sub(r"\s+", " ", line).strip(" -–|·:")
    if len(line) > 48:
        line = line[:48].rsplit(" ", 1)[0].rstrip(",.;:-–") + "…"
    return line


def update_reels(posts, src, old):
    """Neue Reels aus dem Feed vorne einfügen, bekannte behalten, auf MAX_REELS kürzen."""
    reels = list((old or {}).get("reels") or [])
    known = {r["permalink"].rstrip("/").split("/")[-1]: r for r in reels}
    REELS.mkdir(parents=True, exist_ok=True)
    for p in posts:
        if not (p.get("isReel") or p.get("mediaType") == "VIDEO") or not p.get("permalink"):
            continue
        code = re.sub(r"[^\w-]", "", p["permalink"].rstrip("/").split("/")[-1])
        if not code:
            continue
        caption = (p.get("prunedCaption") or p.get("caption") or "").strip()
        r = known.get(code)
        if r is None:
            url = p.get("thumbnailUrl") or pick_size(p)[0]
            if not url:
                continue
            name = code + (".webp" if ".webp" in url.split("?")[0] or "behold" in url else ".jpg")
            f = REELS / name
            if not f.exists():
                data = pathlib.Path(url).read_bytes() if src and not url.startswith("http") else get(url, binary=True)
                if len(data) < 500:
                    print(f"Reel-Bild fehlerhaft, übersprungen: {url}")
                    continue
                f.write_bytes(data)
            r = {"permalink": f"https://www.instagram.com/reel/{code}/", "img": f"images/reels/{name}"}
            reels.append(r)
            known[code] = r
        r["date"] = str(p.get("timestamp", ""))[:10] or r.get("date", "")
        if caption:
            r["caption"] = short_title(caption)
    reels.sort(key=lambda r: r.get("date", ""), reverse=True)
    return reels[:MAX_REELS]


def main():
    src = sys.argv[2] if len(sys.argv) == 3 and sys.argv[1] == "--file" else None
    if not src and not FEED_URL:
        print("Noch keine Behold-Feed-Adresse eingetragen, nichts zu tun.")
        return
    feed = json.loads(pathlib.Path(src).read_text(encoding="utf-8") if src else get(FEED_URL))
    posts = feed.get("posts") if isinstance(feed, dict) else feed
    if not isinstance(posts, list) or not posts:
        raise SystemExit("Feed enthält keine Beiträge")
    print(f"Feed: {len(posts)} Beiträge")
    for p in posts:
        print(" ", str(p.get("timestamp", ""))[:10], p.get("mediaType"), "Reel" if p.get("isReel") else "-", p.get("permalink"))
    IMG.mkdir(parents=True, exist_ok=True)
    out, keep = [], set()
    for p in posts[:MAX_POSTS]:
        pid = re.sub(r"[^\w-]", "", str(p.get("id", "")))
        url, w, h = pick_size(p)
        if not pid or not url or not p.get("permalink"):
            continue
        ext = ".webp" if ".webp" in url.split("?")[0] or "behold" in url else ".jpg"
        name = pid + ext
        keep.add(name)
        f = IMG / name
        if not f.exists():
            data = pathlib.Path(url).read_bytes() if src and not url.startswith("http") else get(url, binary=True)
            if len(data) < 500:
                raise SystemExit(f"Bild zu klein / fehlerhaft: {url}")
            f.write_bytes(data)
        out.append({
            "id": pid, "permalink": p["permalink"], "type": p.get("mediaType", "IMAGE"),
            "reel": bool(p.get("isReel")), "img": f"images/instagram/{name}", "w": w, "h": h,
            "caption": (p.get("prunedCaption") or p.get("caption") or "").strip()[:300],
            "date": str(p.get("timestamp", ""))[:10],
        })
    if not out:
        raise SystemExit("Keine brauchbaren Beiträge im Feed")
    for old in IMG.iterdir():
        if old.is_file() and old.name not in keep:
            old.unlink()
    old = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else None
    reels = update_reels(posts, src, old)
    d = {"username": feed.get("username", "ericsskf") if isinstance(feed, dict) else "ericsskf", "posts": out, "reels": reels}
    if old == d:
        print("Instagram unverändert.")
        return
    OUT.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"Instagram aktualisiert: {len(out)} Beiträge")


if __name__ == "__main__":
    main()
