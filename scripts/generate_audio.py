#!/usr/bin/env python3
"""
Generate authentic Seoul Korean neural MP3 audio assets for 한걸음 (hangul-go)
using ko-KR-SunHiNeural (female) and ko-KR-InJoonNeural (male).
"""
import asyncio
import json
import os
import subprocess
import sys
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(ROOT, "audio")

VOICES = {
    "f": "ko-KR-SunHiNeural",
    "m": "ko-KR-InJoonNeural",
}


def normalize_text(text: str) -> str:
    return " ".join(str(text or "").split()).strip()


def audio_hash_key(text: str) -> str:
    norm = normalize_text(text)
    if not norm:
        return ""
    data = norm.encode("utf-8")
    h1 = 0x811C9DC5
    h2 = 0x01000193
    for i, b in enumerate(data):
        h1 = ((h1 ^ b) * 0x01000193) & 0xFFFFFFFF
        h2 = ((h2 ^ (b + (i & 0xFF))) * 0x85EBCA6B) & 0xFFFFFFFF
    return f"{h1:08x}{h2:08x}"[:12]


def tts_clean_text(text: str) -> str:
    # Replace slash separators with natural pause commas for smooth spoken audio
    return normalize_text(text).replace(" / ", ", ").replace("/", ", ")


def collect_texts() -> list[str]:
    node_code = r"""
    const fs = require('fs');
    const path = require('path');
    const vm = require('vm');
    const root = process.argv[1];
    const sandbox = { window: {} };
    for (const rel of ['data/hangul.js', 'data/rules.js', 'data/travel.js']) {
      vm.runInNewContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox);
    }
    const w = sandbox.window;
    const set = new Set();
    const add = (t) => {
      const s = String(t || '').replace(/\s+/g, ' ').trim();
      if (s) set.add(s);
    };

    // 1. 40 sounds + consonant names + examples
    for (const item of w.HANGUL_40) {
      add(item.syllable);
      add(item.name);
      for (const ex of (item.examples || [])) add(ex.ko);
    }

    // 2. Confusable pairs lab
    for (const row of w.CONFUSABLE_LAB.trinary) {
      for (const it of row.items) { add(it.syl); add(it.word); }
    }
    for (const vp of w.CONFUSABLE_LAB.vowels) {
      add(vp.left.syl); add(vp.left.word);
      add(vp.right.syl); add(vp.right.word);
    }

    // 3. Batchim 7 & Sound Rules 5
    for (const b of w.BATCHIM_7) {
      add(b.sample);
      for (const wd of b.words) add(wd.ko);
    }
    for (const r of w.SOUND_RULES) {
      for (const ex of r.examples) add(ex.ko);
    }

    // 4. Core 14x10 Syllable Matrix + 5 tense x 6 core vowels
    const initMap = Object.fromEntries(w.HANGUL_COMPOSER.initials.map(x => [x.ch, x.idx]));
    const medMap = Object.fromEntries(w.HANGUL_COMPOSER.medials.map(x => [x.ch, x.idx]));
    for (const r of w.HANGUL_COMPOSER.matrixRows) {
      for (const c of w.HANGUL_COMPOSER.matrixCols) {
        const ch = String.fromCharCode(0xAC00 + (initMap[r] * 21 + medMap[c]) * 28);
        add(ch);
      }
    }
    for (const r of ['ㄲ','ㄸ','ㅃ','ㅆ','ㅉ']) {
      for (const c of ['ㅏ','ㅓ','ㅗ','ㅜ','ㅡ','ㅣ']) {
        const ch = String.fromCharCode(0xAC00 + (initMap[r] * 21 + medMap[c]) * 28);
        add(ch);
      }
    }

    // 5. Travel Scenarios, variants, dialogues
    for (const sc of w.TRAVEL_SCENARIOS) {
      for (const p of sc.phrases) {
        add(p.ko);
        if (p.ko.includes('/')) {
          p.ko.split('/').forEach(part => add(part));
        }
        for (const v of (p.showVariants || [])) add(v.ko);
      }
      if (sc.dialogue) {
        for (const line of sc.dialogue.lines) add(line.ko);
      }
    }

    // 6. Numbers & Street Signs
    for (const it of w.TRAVEL_NUMBERS.sino.items) add(it.ko);
    for (const it of w.TRAVEL_NUMBERS.native.items) add(it.ko);
    for (const sg of w.STREET_SIGNS) add(sg.ko);

    // 7. Extra helpful beginner quiz & demo words
    for (const extra of ['한', '글', '가', '고', '네', '아니요', '직진', '오른쪽', '왼쪽', '아아', '고마워요', '너무 맛있어요!', '가까워요', '조금 멀어요']) {
      add(extra);
    }

    console.log(JSON.stringify(Array.from(set).sort()));
    """
    out = subprocess.check_output(["node", "-e", node_code, ROOT], text=True)
    return json.loads(out)


async def generate_one(sem: asyncio.Semaphore, text: str, vcode: str, voice_name: str, stats: dict):
    key = audio_hash_key(text)
    sub = os.path.join(AUDIO_DIR, vcode, key[:2])
    os.makedirs(sub, exist_ok=True)
    out_path = os.path.join(sub, f"{key}.mp3")
    if os.path.exists(out_path) and os.path.getsize(out_path) > 2000:
        stats["cached"] += 1
        return key

    spoken = tts_clean_text(text)
    # Slightly measured rate for single syllables and short words so beginners hear every sound accurately
    n = len(spoken.replace(" ", ""))
    if n <= 1:
        rate = "-12%"
    elif n <= 4:
        rate = "-6%"
    else:
        rate = "-4%"

    async with sem:
        last_err = None
        for attempt in range(4):
            try:
                comm = edge_tts.Communicate(spoken, voice_name, rate=rate)
                await comm.save(out_path)
                if os.path.exists(out_path) and os.path.getsize(out_path) > 2000:
                    stats["generated"] += 1
                    return key
            except Exception as e:
                last_err = e
                await asyncio.sleep(0.8 * (attempt + 1))
        print(f"[WARN] Failed {vcode}/{key} ({text}): {last_err}", file=sys.stderr)
        stats["failed"] += 1
        return None


async def main():
    texts = collect_texts()
    print(f"Collected {len(texts)} unique Korean clips. Generating dual-voice neural MP3s...")
    sem = asyncio.Semaphore(10)
    manifest = {"f": [], "m": []}
    stats = {"generated": 0, "cached": 0, "failed": 0}

    for vcode, voice_name in VOICES.items():
        tasks = [generate_one(sem, t, vcode, voice_name, stats) for t in texts]
        results = await asyncio.gather(*tasks)
        manifest[vcode] = sorted(k for k in results if k)
        print(f"Voice {vcode} ({voice_name}): {len(manifest[vcode])}/{len(texts)} ready.")

    os.makedirs(AUDIO_DIR, exist_ok=True)
    index_path = os.path.join(AUDIO_DIR, "index.js")
    with open(index_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated dual-voice Seoul Korean neural audio manifest\n")
        f.write('window.HANGULGO_VOICES = { f: "ko-KR-SunHiNeural", m: "ko-KR-InJoonNeural" };\n')
        f.write(f"window.HANGULGO_AUDIO_F = new Set({json.dumps(manifest['f'], separators=(',', ':'))});\n")
        f.write(f"window.HANGULGO_AUDIO_M = new Set({json.dumps(manifest['m'], separators=(',', ':'))});\n")

    print(f"Done! generated={stats['generated']} cached={stats['cached']} failed={stats['failed']}")
    if stats["failed"] > 0:
        sys.exit(1)


if __name__ == "__main__":
    asyncio.run(main())
