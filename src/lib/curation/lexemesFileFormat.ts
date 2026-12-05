/**
 * lexemes.json bicim korumasi — KLOS round-trip kurali
 * (bkz. memory: cerkesce-lexemes-format-ve-paralel-yazici).
 *
 * Dosya COMPACT | indent2 (+son satir NL / CRLF varyantlari) bicimlerinde
 * yasar; paralel yazicilar (Python kürasyon betikleri dahil) farkli bicim
 * yazabildigi icin kürasyon API'leri okudugu bicimi BOZMAMALIDIR.
 *
 * Serilestirme, kaynak metinle birebir round-trip dogrulamasi yapar;
 * hicbir bicimle eslesmezse hata firlatir (sessiz bicim degisimi yasak —
 * KLOS betikleriyle ayni disiplin).
 */
export function serializeLexemesPreservingFormat(data: unknown, rawText: string): string {
  const crlf = rawText.includes("\r\n");
  const norm = crlf ? rawText.replace(/\r\n/g, "\n") : rawText;
  const trailingNl = norm.endsWith("\n");
  const body = trailingNl ? norm.slice(0, -1) : norm;

  const compact = JSON.stringify(data);
  const indent2 = JSON.stringify(data, null, 2);

  let out: string;
  if (body === compact) {
    out = compact;
  } else if (body === indent2) {
    out = indent2;
  } else {
    throw new Error(
      "lexemes.json round-trip basarisiz (compact/indent2/sonNL/CRLF varyantlari denendi) — yazma iptal edildi, dosya degismedi."
    );
  }

  if (trailingNl) out += "\n";
  if (crlf) out = out.replace(/\n/g, "\r\n");
  return out;
}
