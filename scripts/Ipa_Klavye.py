import json
import os
import re
import shutil
import tempfile
import tkinter as tk
from datetime import datetime
from pathlib import Path
from tkinter import filedialog, messagebox, ttk

PROJECT_ROOT = Path(r"D:\projeler\Cerkesce")
ALPHABET_TS = PROJECT_ROOT / "src" / "constants" / "alphabet.ts"
LEXEMES_JSON = PROJECT_ROOT / "public" / "data" / "linguistic" / "lexemes.json"

CYRILLIC_RE = re.compile(r"[А-Яа-яЁёӀӏІі]")

# Uzunluk sırasına göre (4'lü -> 3'lü -> 2'li -> 1'li grafemler) kanonik IPA tablosu
BASE_IPA_MAP = {
    # 4-grafemler
    "кхъу": {"ADY": "qχʷ", "KBD": "qχʷ"},
    # 3-grafemler
    "кхъ": {"ADY": "qχ", "KBD": "qχ"},
    "къу": {"ADY": "qʷ", "KBD": "qʷ"},
    "кӀу": {"ADY": "kʼʷ", "KBD": "kʼʷ"},
    "кӀо": {"ADY": "kʼʷa", "KBD": "kʼʷa"},
    "къо": {"ADY": "qʷa", "KBD": "qʷa"},
    "гъо": {"ADY": "ʁʷa", "KBD": "ʁʷa"},
    "хъо": {"ADY": "χʷa", "KBD": "χʷa"},
    "шъо": {"ADY": "ʂʷa", "KBD": "ʂʷa"},
    "жъо": {"ADY": "ʐʷa", "KBD": "ʐʷa"},
    "шӀо": {"ADY": "ʃʼʷa", "KBD": "ʃʼʷa"},
    "пӀо": {"ADY": "pʼʷa", "KBD": "pʼʷa"},
    "тӀо": {"ADY": "tʼʷa", "KBD": "tʼʷa"},
    "гъу": {"ADY": "ʁʷ", "KBD": "ʁʷ"},
    "хъу": {"ADY": "χʷ", "KBD": "χʷ"},
    "хьу": {"ADY": "ħʷ", "KBD": "ħʷ"},
    "щӀу": {"ADY": "ɕʼʷ", "KBD": "ɕʼʷ"},
    "шӀу": {"ADY": "ʃʼʷ", "KBD": "ʃʼʷ"},
    "жъу": {"ADY": "ʐʷ", "KBD": "ʐʷ"},
    "шъу": {"ADY": "ʂʷ", "KBD": "ʂʷ"},
    "тӀу": {"ADY": "tʼʷ", "KBD": "tʼʷ"},
    "пӀу": {"ADY": "pʼʷ", "KBD": "pʼʷ"},
    "дзу": {"ADY": "dzʷ", "KBD": "dzʷ"},
    # 2-grafemler
    "гу": {"ADY": "ɡʷ", "KBD": "ɡʷ"},
    "ку": {"ADY": "kʷ", "KBD": "kʷ"},
    "ху": {"ADY": "xʷ", "KBD": "xʷ"},
    "цу": {"ADY": "tsʷ", "KBD": "tsʷ"},
    "къ": {"ADY": "q", "KBD": "q"},
    "кӀ": {"ADY": "tʃʼ", "KBD": "kʼ"},
    "гъ": {"ADY": "ʁ", "KBD": "ʁ"},
    "хъ": {"ADY": "χ", "KBD": "χ"},
    "хь": {"ADY": "ħ", "KBD": "ħ"},
    "щӀ": {"ADY": "ɕʼ", "KBD": "ɕʼ"},
    "шӀ": {"ADY": "ʃʼ", "KBD": "ʃʼ"},
    "жъ": {"ADY": "ʐ", "KBD": "ʐ"},
    "шъ": {"ADY": "ʂ", "KBD": "ʂ"},
    "жь": {"ADY": "ʑ", "KBD": "ʑ"},
    "чъ": {"ADY": "tʂ", "KBD": "tʂ"},
    "лъ": {"ADY": "ɬ", "KBD": "ɬ"},
    "лӀ": {"ADY": "ɬʼ", "KBD": "ɬʼ"},
    "фӀ": {"ADY": "fʼ", "KBD": "fʼ"},
    "цӀ": {"ADY": "tsʼ", "KBD": "tsʼ"},
    "чӀ": {"ADY": "tʂʼ", "KBD": "tʃʼ"},
    "дж": {"ADY": "dʒ", "KBD": "dʒ"},
    "дз": {"ADY": "dz", "KBD": "dz"},
    "тӀ": {"ADY": "tʼ", "KBD": "tʼ"},
    "пӀ": {"ADY": "pʼ", "KBD": "pʼ"},
    "Ӏу": {"ADY": "ʔʷ", "KBD": "ʔʷ"},
    "Ӏо": {"ADY": "ʔʷa", "KBD": "ʔʷa"},
    "Ӏэ": {"ADY": "ʔa", "KBD": "ʔa"},
    # Tek harfler
    "а": {"ADY": "aː", "KBD": "aː"},
    "б": {"ADY": "b", "KBD": "b"},
    "в": {"ADY": "v", "KBD": "v"},
    "г": {"ADY": "ɣ", "KBD": "ɣ"},
    "д": {"ADY": "d", "KBD": "d"},
    "е": {"ADY": "ja", "KBD": "ja"},
    "ё": {"ADY": "jo", "KBD": "jo"},
    "ж": {"ADY": "ʒ", "KBD": "ʒ"},
    "з": {"ADY": "z", "KBD": "z"},
    "и": {"ADY": "jə", "KBD": "jə"},
    "й": {"ADY": "j", "KBD": "j"},
    "к": {"ADY": "k", "KBD": "k"},
    "л": {"ADY": "l", "KBD": "ɮ"},
    "м": {"ADY": "m", "KBD": "m"},
    "н": {"ADY": "n", "KBD": "n"},
    "о": {"ADY": "o", "KBD": "o"},
    "п": {"ADY": "p", "KBD": "p"},
    "р": {"ADY": "r", "KBD": "r"},
    "с": {"ADY": "s", "KBD": "s"},
    "т": {"ADY": "t", "KBD": "t"},
    "у": {"ADY": "w", "KBD": "w"},
    "ф": {"ADY": "f", "KBD": "f"},
    "х": {"ADY": "x", "KBD": "x"},
    "ц": {"ADY": "ts", "KBD": "ts"},
    "ч": {"ADY": "tʃ", "KBD": "tʃ"},
    "ш": {"ADY": "ʃ", "KBD": "ʃ"},
    "щ": {"ADY": "ɕ", "KBD": "ɕ"},
    "ъ": {"ADY": "", "KBD": ""},
    "ы": {"ADY": "ə", "KBD": "ə"},
    "ь": {"ADY": "", "KBD": ""},
    "э": {"ADY": "a", "KBD": "a"},
    "ю": {"ADY": "ju", "KBD": "ju"},
    "я": {"ADY": "jaː", "KBD": "jaː"},
    "Ӏ": {"ADY": "ʔ", "KBD": "ʔ"},
}


def normalize_palochka(text: str, lower: bool = False) -> str:
    """Tüm Palochka varyantlarını (1, I, l, І, і, ӏ) kanonik Ӏ (U+04C0) yapar."""
    text = text.replace("ӏ", "Ӏ").replace("І", "Ӏ").replace("і", "Ӏ")
    # Regex lower()'dan önce çalışmalı; aksi halde büyük 'I' -> 'i' olup kaçar.
    text = re.sub(r"(?<=[А-Яа-яЁёӀ])[1Il]", "Ӏ", text)
    text = re.sub(r"[1Il](?=[А-Яа-яЁёӀ])", "Ӏ", text)
    if lower:
        # Python'da "Ӏ".lower() -> "ӏ" (U+04CF) olur; tekrar U+04C0'a sabitlenir.
        text = text.lower().replace("ӏ", "Ӏ")
    return text


def detect_json_style(text: str):
    """Mevcut JSON'un minified/girinti, ayırıcı ve satır sonu biçimini korur."""
    nl_count = text.count("\n")
    trailing = "\r\n" if text.endswith("\r\n") else ("\n" if text.endswith("\n") else "")
    minified = nl_count == 0 or (nl_count == 1 and bool(trailing))

    if minified:
        sp_cnt = len(re.findall(r'": "', text[:4000]))
        cp_cnt = len(re.findall(r'":"', text[:4000]))
        separators = (", ", ": ") if sp_cnt > cp_cnt else (",", ":")
        return True, None, separators, trailing

    m = re.search(r"\n( +)\"", text)
    indent = len(m.group(1)) if m else 2
    # Girintili JSON'da standart ayırıcı virgül sonrası boşluksuz olmalıdır.
    return False, indent, (",", ": "), trailing


def load_alphabet_from_ts(ts_path: Path):
    """alphabet.ts dosyasını okur; Kiril içeren bozuk değerleri reddeder."""
    ipa_map = {
        normalize_palochka(k, lower=True): dict(v)
        for k, v in BASE_IPA_MAP.items()
    }
    loaded_count = 0

    if not ts_path.exists():
        return ipa_map, 0

    text = ts_path.read_text(encoding="utf-8-sig")
    blocks = re.findall(r"\{[^{}]+\}", text, flags=re.DOTALL)
    for blk in blocks:
        m_char = re.search(
            r"""(?:letter|char|cyrillic|form|upper|lower)\s*:\s*['"]([^'"]+)['"]""",
            blk,
        )
        if not m_char:
            continue
        raw_letter = m_char.group(1).strip().split("/")[0].strip()
        key = normalize_palochka(raw_letter, lower=True)
        if not key or len(key) > 5:
            continue

        m_ipa = re.search(r"""\bipa\s*:\s*['"]([^'"]+)['"]""", blk)
        m_ady = re.search(r"""(?:adyIpa|ipaAdyghe|adygheIpa)\s*:\s*['"]([^'"]+)['"]""", blk)
        m_kbd = re.search(r"""(?:kbdIpa|ipaKabardian|kabardianIpa)\s*:\s*['"]([^'"]+)['"]""", blk)

        def clean_ipa(match_obj):
            if not match_obj:
                return ""
            val = match_obj.group(1).strip().strip("/[]").split(",")[0].strip()
            if CYRILLIC_RE.search(val):
                return ""
            return val

        gen_val = clean_ipa(m_ipa)
        ady_val = clean_ipa(m_ady) or gen_val
        kbd_val = clean_ipa(m_kbd) or gen_val

        if ady_val or kbd_val:
            entry = ipa_map.setdefault(key, {"ADY": "", "KBD": ""})
            if ady_val:
                entry["ADY"] = ady_val
            if kbd_val:
                entry["KBD"] = kbd_val
            loaded_count += 1

    return ipa_map, loaded_count


def load_lexeme_index(lexemes_path: Path):
    """lexemes.json içinden form -> kompakt kayıt özeti eşlemesini yükler."""
    by_form = {}
    if not lexemes_path.exists():
        return by_form
    try:
        data = json.loads(lexemes_path.read_text(encoding="utf-8-sig"))
        if not isinstance(data, list):
            return by_form
        for lx in data:
            if not isinstance(lx, dict):
                continue
            form = normalize_palochka(str(lx.get("form") or "").strip())
            if not form:
                continue
            by_form.setdefault(form, []).append({
                "id": lx.get("id"),
                "dialect": lx.get("dialect"),
                "has_ipa": bool(str(lx.get("ipa") or "").strip()),
            })
    except Exception:
        return {}
    return by_form


def word_to_ipa(
    word: str,
    ipa_map: dict,
    dialect: str = "KBD",
    fix_palochka: bool = True,
    sorted_keys: list | None = None,
) -> str:
    src = normalize_palochka(word.strip()) if fix_palochka else word.strip()
    if not src:
        return ""

    keys = sorted_keys if sorted_keys is not None else sorted(ipa_map.keys(), key=len, reverse=True)
    parts = []
    for token in src.split():
        low = normalize_palochka(token, lower=True) if fix_palochka else token.lower()
        i = 0
        out = []
        while i < len(low):
            matched = False
            for k in keys:
                if low.startswith(k, i):
                    val = ipa_map[k].get(dialect) or ipa_map[k].get("KBD") or ""
                    out.append(val)
                    i += len(k)
                    matched = True
                    break
            if not matched:
                ch = low[i]
                if ch not in {"-", "’", "'"}:
                    out.append(ch)
                i += 1
        token_ipa = "".join(out)
        token_ipa = (
            token_ipa.replace("tʼs", "tsʼ")
            .replace("tʼʂ", "tʂʼ")
            .replace("tʃʷʼ", "kʼʷ")
        )
        parts.append(token_ipa)
    return f"/{' '.join(parts)}/"


class IPAConverterApp:
    def __init__(self, root: tk.Tk):
        self.root = root
        self.root.title("Çerkesçe IPA Çevirici & Veritabanı Eşleyici")
        self.root.geometry("900x700")
        self.root.minsize(740, 560)

        self.ipa_map, self.loaded_count = load_alphabet_from_ts(ALPHABET_TS)
        self.sorted_keys = sorted(self.ipa_map.keys(), key=len, reverse=True)
        self.lexeme_index = load_lexeme_index(LEXEMES_JSON)
        self.last_rows = []

        self.dialect_var = tk.StringVar(value="AUTO")
        self.format_var = tk.StringVar(value="side_by_side")
        self.palochka_var = tk.BooleanVar(value=True)
        self.only_empty_var = tk.BooleanVar(value=True)
        self.status_var = tk.StringVar()

        self._build_ui()
        self._load_sample()

    def _build_ui(self):
        pad = {"padx": 12, "pady": 6}

        # Üst durum çubuğu
        top = ttk.Frame(self.root)
        top.pack(fill="x", **pad)

        db_part = (
            f"✓ Sözlük bağlı ({len(self.lexeme_index):,} benzersiz form)"
            if self.lexeme_index
            else "ℹ lexemes.json bulunamadı (çevrimdışı mod)"
        )
        alpha_part = (
            f"alphabet.ts: {self.loaded_count} kural yüklendi"
            if self.loaded_count > 0
            else "alphabet.ts: 0 kural (BASE_IPA_MAP kullanılıyor)"
        )
        top_color = "#166534" if (self.lexeme_index and self.loaded_count > 0) else "#92400e"
        ttk.Label(
            top,
            text=f"{db_part}  |  {alpha_part}",
            foreground=top_color,
            font=("Segoe UI", 9, "bold"),
        ).pack(side="left")

        # Ayarlar
        opts = ttk.LabelFrame(self.root, text="Ayarlar")
        opts.pack(fill="x", **pad)

        ttk.Label(opts, text="Lehçe:").grid(row=0, column=0, padx=8, pady=6, sticky="w")
        ttk.Radiobutton(opts, text="Otomatik (Sözlükten)", variable=self.dialect_var, value="AUTO", command=self.convert).grid(row=0, column=1, padx=4, sticky="w")
        ttk.Radiobutton(opts, text="Kabardeyce (KBD)", variable=self.dialect_var, value="KBD", command=self.convert).grid(row=0, column=2, padx=4, sticky="w")
        ttk.Radiobutton(opts, text="Adıgece (ADY)", variable=self.dialect_var, value="ADY", command=self.convert).grid(row=0, column=3, padx=4, sticky="w")
        ttk.Checkbutton(
            opts,
            text="1 / I → Ӏ (Palochka) düzelt",
            variable=self.palochka_var,
            command=self.convert,
        ).grid(row=0, column=4, padx=14, sticky="w")

        ttk.Label(opts, text="Çıktı Biçimi:").grid(row=1, column=0, padx=8, pady=6, sticky="w")
        ttk.Radiobutton(opts, text="Kelime → IPA (Yan Yana)", variable=self.format_var, value="side_by_side", command=self.convert).grid(row=1, column=1, padx=4, sticky="w")
        ttk.Radiobutton(opts, text="Veritabanı JSON (ID'li)", variable=self.format_var, value="json", command=self.convert).grid(row=1, column=2, padx=4, sticky="w")
        ttk.Radiobutton(opts, text="Virgüllü Çift (kelime: /ipa/)", variable=self.format_var, value="comma_pairs", command=self.convert).grid(row=1, column=3, padx=4, sticky="w")
        ttk.Radiobutton(opts, text="Sadece IPA", variable=self.format_var, value="ipa_only", command=self.convert).grid(row=1, column=4, padx=4, sticky="w")

        ttk.Checkbutton(
            opts,
            text="Yazımda sadece boş IPA'ları doldur (mevcut kürasyonlu IPA'ları koru)",
            variable=self.only_empty_var,
        ).grid(row=2, column=0, columnspan=5, padx=8, pady=(2, 6), sticky="w")

        # Giriş kutusu
        in_frame = ttk.LabelFrame(self.root, text="Kelimeler (arasına virgül, noktalı virgül veya yeni satır koyun)")
        in_frame.pack(fill="both", expand=True, **pad)

        self.input_text = tk.Text(in_frame, height=6, font=("Segoe UI", 12), wrap="word")
        self.input_text.pack(fill="both", expand=True, padx=8, pady=8)
        self.input_text.bind("<KeyRelease>", lambda _e: self.convert())
        self.input_text.bind("<<Paste>>", lambda _e: self.root.after(10, self.convert))

        # Düğmeler
        btns = ttk.Frame(self.root)
        btns.pack(fill="x", **pad)

        ttk.Button(btns, text="IPA'ya Çevir", command=self.convert).pack(side="left", padx=(0, 6))
        ttk.Button(btns, text="Sonucu Kopyala", command=self.copy_output).pack(side="left", padx=6)
        ttk.Button(btns, text="Dosyaya Kaydet...", command=self.save_output).pack(side="left", padx=6)
        ttk.Button(
            btns,
            text="Veritabanına İşle (lexemes.json)",
            command=lambda: self.write_to_database(self.only_empty_var.get()),
        ).pack(side="left", padx=12)

        ttk.Button(btns, text="Örnek Yükle", command=self._load_sample).pack(side="right", padx=(6, 0))
        ttk.Button(btns, text="Temizle", command=self.clear_all).pack(side="right", padx=6)

        # Çıkış kutusu
        out_frame = ttk.LabelFrame(self.root, text="Çıktı (Kelime ve IPA Yan Yana)")
        out_frame.pack(fill="both", expand=True, **pad)

        self.output_text = tk.Text(out_frame, height=10, font=("Consolas", 11), wrap="word", bg="#f8fafc")
        self.output_text.pack(fill="both", expand=True, padx=8, pady=8)

        # Alt bilgi
        ttk.Label(
            self.root,
            textvariable=self.status_var,
            foreground="#334155",
            font=("Segoe UI", 9),
        ).pack(fill="x", padx=12, pady=(0, 8))

    def _parse_words(self, raw: str):
        items = re.split(r"[,;\r\n]+", raw)
        return [w.strip() for w in items if w.strip()]

    def _effective_dialect(self, raw_dialect: str | None, dialect_mode: str) -> str:
        if dialect_mode != "AUTO":
            return dialect_mode
        return "ADY" if raw_dialect == "ADY" else "KBD"

    def convert(self):
        raw = self.input_text.get("1.0", "end").strip()
        words = self._parse_words(raw)
        dialect_mode = self.dialect_var.get()
        fmt = self.format_var.get()
        fix_pal = self.palochka_var.get()

        if not words:
            self.last_rows = []
            self.output_text.delete("1.0", "end")
            self.status_var.set("Hazır — kelimeleri aralarına virgül koyarak yapıştırın.")
            return

        rows = []
        cyrillic_warnings = 0

        for w in words:
            norm_w = normalize_palochka(w) if fix_pal else w
            matches = self.lexeme_index.get(normalize_palochka(norm_w), [])
            matched_ids = [m["id"] for m in matches if m.get("id")]
            empty_count = sum(1 for m in matches if not m.get("has_ipa"))
            distinct_dialects = sorted({
                self._effective_dialect(m.get("dialect"), "AUTO")
                for m in matches
            })

            if dialect_mode == "AUTO":
                eff_dialect = self._effective_dialect(
                    matches[0].get("dialect") if matches else None,
                    "AUTO",
                )
            else:
                eff_dialect = dialect_mode

            ipa = word_to_ipa(norm_w, self.ipa_map, eff_dialect, fix_pal, self.sorted_keys)
            if CYRILLIC_RE.search(ipa):
                cyrillic_warnings += 1

            rows.append({
                "ids": matched_ids,
                "form": norm_w,
                "dialect": eff_dialect,
                "multi_dialect": dialect_mode == "AUTO" and len(distinct_dialects) > 1,
                "empty_count": empty_count,
                "ipa": ipa,
            })

        self.last_rows = rows

        if fmt == "side_by_side":
            lines = []
            for r in rows:
                tags = []
                if r["ids"]:
                    tags.append(f"[{', '.join(r['ids'])}]")
                    if r["empty_count"]:
                        tags.append(f"(boş IPA: {r['empty_count']})")
                if r["multi_dialect"]:
                    tags.append("(çok lehçeli: yazımda her kayıt kendi lehçesini alır)")
                suffix = f"  {' '.join(tags)}" if tags else ""
                lines.append(f"{r['form']}  →  {r['ipa']}{suffix}")
            result = "\n".join(lines)
        elif fmt == "comma_pairs":
            result = ", ".join(f"{r['form']}: {r['ipa']}" for r in rows)
        elif fmt == "ipa_only":
            result = ", ".join(r["ipa"] for r in rows)
        else:
            payload = [
                {
                    "ids": r["ids"],
                    "form": r["form"],
                    "dialect": r["dialect"],
                    "ipa": r["ipa"],
                }
                for r in rows
            ]
            result = json.dumps(payload, ensure_ascii=False, indent=2)

        self.output_text.delete("1.0", "end")
        self.output_text.insert("1.0", result)

        matched_count = sum(1 for r in rows if r["ids"])
        warn_txt = f" | ⚠ {cyrillic_warnings} kayıtta Kiril uyarısı!" if cyrillic_warnings else " | ✓ Kiril sızıntısı: 0"
        self.status_var.set(
            f"Toplam {len(rows)} kelime çevrildi | Sözlükte eşleşen: {matched_count}{warn_txt}"
        )

    def write_to_database(self, only_empty: bool = True):
        # Sağ tık yapıştırma gibi olaylarda last_rows güncel kalsın.
        self.convert()

        if not self.last_rows:
            messagebox.showwarning("Uyarı", "Önce üst kutuya kelime girin.")
            return
        if not LEXEMES_JSON.exists():
            messagebox.showerror("Hata", f"Veritabanı bulunamadı:\n{LEXEMES_JSON}")
            return

        bad = [r for r in self.last_rows if CYRILLIC_RE.search(r["ipa"])]
        if bad:
            messagebox.showerror(
                "Güvenlik Engeli",
                f"{len(bad)} kelimenin IPA çıktısında Kiril harfi tespit edildi. Veritabanına yazım durduruldu.",
            )
            return

        raw = LEXEMES_JSON.read_bytes()
        has_bom = raw.startswith(b"\xef\xbb\xbf")
        text = (raw[3:] if has_bom else raw).decode("utf-8")
        minified, indent, separators, trailing = detect_json_style(text)

        data = json.loads(text)
        if not isinstance(data, list):
            messagebox.showerror("Hata", "lexemes.json beklenen liste biçiminde değil.")
            return

        fix_pal = self.palochka_var.get()
        dialect_mode = self.dialect_var.get()
        target_forms = {r["form"] for r in self.last_rows}

        updates = []
        skipped_filled = 0
        for idx, lx in enumerate(data):
            if not isinstance(lx, dict):
                continue
            raw_form = str(lx.get("form") or "").strip()
            cmp_form = normalize_palochka(raw_form) if fix_pal else raw_form
            if cmp_form not in target_forms:
                continue

            if only_empty and str(lx.get("ipa") or "").strip():
                skipped_filled += 1
                continue

            eff_dialect = self._effective_dialect(lx.get("dialect"), dialect_mode)
            new_ipa = word_to_ipa(cmp_form, self.ipa_map, eff_dialect, fix_pal, self.sorted_keys)
            if CYRILLIC_RE.search(new_ipa):
                messagebox.showerror(
                    "Güvenlik Engeli",
                    f"{lx.get('id')} ({raw_form}) IPA çıktısında Kiril harfi tespit edildi.",
                )
                return
            updates.append((idx, new_ipa, f"ipa-gui-{eff_dialect.lower()}"))

        if not updates:
            messagebox.showinfo(
                "Bilgi",
                f"Güncellenecek kayıt yok (dolu olduğu için atlanan: {skipped_filled}).",
            )
            return

        mode_note = (
            "Dolu IPA kayıtları korunacaktır."
            if only_empty
            else "DİKKAT: Dolu IPA kayıtlarının da üzerine yazılacaktır!"
        )
        ok = messagebox.askyesno(
            "Veritabanına İşle",
            f"lexemes.json içindeki {len(updates)} kaydın 'ipa' ve 'ipaSource' alanı güncellenecek.\n"
            f"Dolu olduğu için atlanan: {skipped_filled}\n"
            f"{mode_note}\n"
            f"Mevcut dosya biçimi ({'minified' if minified else f'indent={indent}'}) korunur ve yedek alınır.\n\n"
            f"Devam edilsin mi?",
        )
        if not ok:
            return

        ts = datetime.now().strftime("%Y%m%d_%H%M%S")
        backup_path = Path(tempfile.gettempdir()) / f"lexemes_backup_{ts}.json"
        shutil.copy2(LEXEMES_JSON, backup_path)

        for idx, new_ipa, new_src in updates:
            data[idx]["ipa"] = new_ipa
            data[idx]["ipaSource"] = new_src

        out_text = json.dumps(data, ensure_ascii=False, indent=indent, separators=separators)
        if not minified and trailing == "\r\n":
            out_text = out_text.replace("\n", "\r\n")
        out_bytes = (b"\xef\xbb\xbf" if has_bom else b"") + (out_text + trailing).encode("utf-8")

        tmp = LEXEMES_JSON.with_name(f".{LEXEMES_JSON.name}.{os.getpid()}.tmp")
        try:
            with open(tmp, "wb") as fh:
                fh.write(out_bytes)
                fh.flush()
                os.fsync(fh.fileno())
            os.replace(tmp, LEXEMES_JSON)
        finally:
            if tmp.exists():
                tmp.unlink()

        self.lexeme_index = load_lexeme_index(LEXEMES_JSON)
        self.convert()
        self.status_var.set(
            f"✓ {len(updates)} kayıt işlendi, {skipped_filled} dolu kayıt korundu (Yedek: {backup_path})"
        )
        messagebox.showinfo(
            "Tamamlandı",
            f"✓ {len(updates)} kayıt güncellendi (atlanan dolu: {skipped_filled}).\n"
            f"Yedek:\n{backup_path}\n\n"
            f"Doğrulama için:\nnode scripts/validate-linguistic.mjs",
        )

    def copy_output(self):
        txt = self.output_text.get("1.0", "end").strip()
        if not txt:
            return
        self.root.clipboard_clear()
        self.root.clipboard_append(txt)
        self.status_var.set("✓ Çıktı panoya kopyalandı!")

    def save_output(self):
        txt = self.output_text.get("1.0", "end").strip()
        if not txt:
            return
        ext = ".json" if self.format_var.get() == "json" else ".txt"
        path = filedialog.asksaveasfilename(
            initialdir=str(PROJECT_ROOT),
            defaultextension=ext,
            filetypes=[("JSON Dosyası", "*.json"), ("Metin Dosyası", "*.txt")],
        )
        if path:
            Path(path).write_text(txt + "\n", encoding="utf-8")
            self.status_var.set(f"✓ Kaydedildi: {path}")

    def clear_all(self):
        self.input_text.delete("1.0", "end")
        self.output_text.delete("1.0", "end")
        self.last_rows = []
        self.status_var.set("Temizlendi.")

    def _load_sample(self):
        self.input_text.delete("1.0", "end")
        self.input_text.insert("1.0", "бгъалъэ, бгъущы, бэшхыгъ, гъэкӀапӀэ, гъэбгъэкӀо, джабэбэгъӀан")
        self.convert()


if __name__ == "__main__":
    root = tk.Tk()
    app = IPAConverterApp(root)
    root.mainloop()