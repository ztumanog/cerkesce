/**
 * File: src/components/layout/Kaynaklar.tsx
 * Layer: UI
 * Updated: AG-DICT-139 — Kanonik 5 kategorili kaynak kataloğu ve
 * KCHYA (2013) / Amaltus bibliyografik düzeltmesi.
 */
"use client";

import { useMemo, useState } from "react";
// @ts-ignore: TypeScript JSON modülünü tanımadığında hata vermemesi için
import rawManifest from "@/data/dictionaries.json";
import {
  CANONICAL_SOURCE_CATALOG,
  SOURCE_CATEGORIES,
  type CanonicalSourceEntry,
  type SourceCategory,
} from "@/lib/governance/canonicalSourceCatalog";
import morphemeSourceRegistry from "../../../public/data/linguistic/morpheme_sources.json";

export interface TemaRenkleri {
  arkaPlan: string;
  kartArkaPlan: string;
  yaziAna: string;
  yaziAlt: string;
  kenarlik: string;
  inputArkaPlan: string;
}

interface ManifestKaydi {
  file?: string;
  filename?: string;
  sourceId?: string;
  title?: string | null;
  name?: string | null;
  label?: string | null;
  author?: string | null;
  editor?: string | null;
  publisher?: string | null;
  year?: number | string | null;
  dialect?: string | null;
  total_words?: number | null;
  totalWords?: number | null;
  wordCount?: number | null;
  count?: number | null;
  sourceLanguage?: string | null;
  targetLanguage?: string | null;
  targetLanguages?: string[] | null;
  langPair?: string | null;
  sourceFamily?: string | null;
  sourceType?: string | null;
  dictionaryType?: string | null;
}

interface ManifestKonteyneri {
  dictionaries?: ManifestKaydi[];
  sources?: ManifestKaydi[];
  data?: ManifestKaydi[];
}

export interface KaynaklarProps {
  onClose?: () => void;
  tema?: Partial<TemaRenkleri>;
}

interface MorphemePageEvidence {
  recordId: string;
  proposedId?: string;
  form: string;
  locator: string;
  relation: string;
  summary: string;
  originSourceId?: string;
}

interface MorphemeSourceKaydi {
  sourceId: string;
  author: string;
  title: string;
  year: number | string | null;
  publisher: string;
  citation: string;
  bibliographicVerification: string;
  pageEvidence: MorphemePageEvidence[];
}

const hamManifest = rawManifest as ManifestKaydi[] | ManifestKonteyneri;

const manifestData: ManifestKaydi[] = Array.isArray(hamManifest)
  ? hamManifest
  : hamManifest.dictionaries ||
    hamManifest.sources ||
    hamManifest.data ||
    [];

const manifestByFile = new Map<string, ManifestKaydi>();
const manifestBySourceId = new Map<string, ManifestKaydi>();
for (const item of manifestData) {
  if (item.file) manifestByFile.set(item.file, item);
  if (item.sourceId) manifestBySourceId.set(item.sourceId, item);
}

const morphemeSourceMap = new Map<string, MorphemeSourceKaydi>();
for (const src of morphemeSourceRegistry.sources as MorphemeSourceKaydi[]) {
  morphemeSourceMap.set(src.sourceId, src);
}

const USAGE_LABELS: Record<string, string> = {
  lexemes: "Sözlük maddeleri",
  examples: "Örnek cümleler",
  morphemes_v1: "Morfem V1",
  morphemes_v2: "Morfem V2",
  morphology_reference: "Morfoloji referansı",
  verification_only: "İç doğrulama",
};

const SOURCE_TYPE_LABELS: Record<string, string> = {
  dictionary: "Sözlük",
  external_dictionary: "Harici Sözlük",
  terminology_dictionary: "Terim Sözlüğü",
  proverbs_dictionary: "Atasözleri ve Deyimler",
  grammar_morphology: "Gramer ve Morfoloji",
  orthography_reference: "Alfabe ve Yazım",
  academic_paper: "Akademik Makale",
  academic_chapter: "Kitap Bölümü",
  academic_study: "Akademik Çalışma",
  corpus: "Korpus",
  literary_text: "Edebî Metin",
  local_corpus_index: "Yerel İndeks",
  digital_wiki: "Dijital Ansiklopedi/Sözlük",
  digital_dictionary: "Çevrim İçi Sözlük",
};

function metin(
  ...degerler: Array<string | number | null | undefined>
): string {
  const deger = degerler.find(
    (item) => item !== null && item !== undefined && String(item).trim() !== ""
  );
  return deger === undefined ? "" : String(deger);
}

function manifestForEntry(entry: CanonicalSourceEntry): ManifestKaydi | undefined {
  if (entry.dictionaryFile) {
    return manifestByFile.get(entry.dictionaryFile);
  }
  return manifestBySourceId.get(entry.sourceId);
}

function maddeSayisi(kayit?: ManifestKaydi): number {
  if (!kayit) return 0;
  return Number(
    kayit.total_words ??
      kayit.totalWords ??
      kayit.wordCount ??
      kayit.count ??
      0
  );
}

function dilCifti(entry: CanonicalSourceEntry, manifest?: ManifestKaydi): string {
  if (manifest?.langPair) {
    return manifest.langPair;
  }
  const kaynak = entry.sourceLanguage || manifest?.sourceLanguage || "";
  const hedef =
    manifest?.targetLanguages?.join(" & ") ||
    entry.targetLanguage ||
    manifest?.targetLanguage ||
    "";
  if (!kaynak && !hedef) return "";
  return `${kaynak || "—"} → ${hedef || "—"}`;
}

function dialectLabel(scope: CanonicalSourceEntry["dialectScope"]): string {
  if (scope === "ADY") return "Batı Adığece";
  if (scope === "KBD") return "Doğu Kabardeyce";
  if (scope === "COMMON") return "Ortak (ADY/KBD)";
  return "";
}

function mergedPageEvidence(entry: CanonicalSourceEntry): MorphemePageEvidence[] {
  const ids = entry.morphemeSourceIds ?? [];
  if (ids.length === 0) return [];
  const seen = new Set<string>();
  const out: MorphemePageEvidence[] = [];
  for (const id of ids) {
    const src = morphemeSourceMap.get(id);
    if (!src) continue;
    for (const ev of src.pageEvidence) {
      const k = `${ev.recordId}|${ev.locator}|${ev.form}`;
      if (seen.has(k)) continue;
      seen.add(k);
      out.push({ ...ev, originSourceId: id });
    }
  }
  return out;
}

export default function Kaynaklar({
  onClose,
  tema,
}: KaynaklarProps) {
  const [aramaMetni, setAramaMetni] = useState("");
  const [seciliDiyalekt, setSeciliDiyalekt] = useState<
    "TUMU" | "ADY" | "KBD"
  >("TUMU");
  const [seciliKategori, setSeciliKategori] = useState<
    "TUMU" | SourceCategory
  >("TUMU");

  const aktifTema: TemaRenkleri = useMemo(
    () => ({
      arkaPlan: tema?.arkaPlan || "#FDFBF7",
      kartArkaPlan: tema?.kartArkaPlan || "#FFFFFF",
      yaziAna: tema?.yaziAna || "#2C221E",
      yaziAlt: tema?.yaziAlt || "#8C7A6B",
      kenarlik: tema?.kenarlik || "#EADDC9",
      inputArkaPlan: tema?.inputArkaPlan || "#FAFAFA",
    }),
    [tema]
  );

  // Açık Mektep Kurumsal Renkleri
  const vurguRengi = "#FF4030";
  const doguRengi = "#FFC604";

  const istatistikler = useMemo(() => {
    let toplamMadde = 0;
    let bati = 0;
    let dogu = 0;

    manifestData.forEach((kayit) => {
      toplamMadde += maddeSayisi(kayit);
    });

    CANONICAL_SOURCE_CATALOG.forEach((entry) => {
      if (entry.dialectScope === "ADY") bati += 1;
      if (entry.dialectScope === "KBD") dogu += 1;
    });

    return {
      toplamKaynak: CANONICAL_SOURCE_CATALOG.length,
      toplamMadde,
      bati,
      dogu,
    };
  }, []);

  const filtrelenmisKayitlar = useMemo(() => {
    const arama = aramaMetni.toLocaleLowerCase("tr-TR").trim();

    return CANONICAL_SOURCE_CATALOG.filter((entry) => {
      if (seciliKategori !== "TUMU" && entry.category !== seciliKategori) {
        return false;
      }

      if (seciliDiyalekt === "ADY" && entry.dialectScope !== "ADY" && entry.dialectScope !== "COMMON") {
        return false;
      }
      if (seciliDiyalekt === "KBD" && entry.dialectScope !== "KBD" && entry.dialectScope !== "COMMON") {
        return false;
      }

      if (arama.length === 0) return true;

      const manifest = manifestForEntry(entry);
      const aranabilir = [
        entry.sourceId,
        entry.title,
        entry.turkishTitle,
        entry.originalTitle,
        entry.transliteratedTitle,
        entry.author,
        entry.editor,
        ...(entry.editorialBoard ?? []),
        entry.publisher,
        entry.year,
        entry.dictionaryFile,
        entry.sourceFamily,
        entry.sourceType,
        entry.dialectScope,
        entry.citation,
        ...(entry.volumes ?? []),
        ...(entry.aliases ?? []),
        manifest?.file,
        manifest?.sourceLanguage,
        manifest?.targetLanguage,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("tr-TR");

      return aranabilir.includes(arama);
    });
  }, [aramaMetni, seciliDiyalekt, seciliKategori]);

  const gruplanmisKategoriler = useMemo(() => {
    return SOURCE_CATEGORIES.map((kat, idx) => ({
      ...kat,
      sira: idx + 1,
      kayitlar: filtrelenmisKayitlar.filter((e) => e.category === kat.id),
    })).filter((g) => g.kayitlar.length > 0);
  }, [filtrelenmisKayitlar]);

  return (
    <main
      style={{
        backgroundColor: aktifTema.arkaPlan,
        color: aktifTema.yaziAna,
      }}
      className="min-h-screen px-4 py-8 sm:px-8"
    >
      <div className="mx-auto max-w-5xl">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            style={{ color: vurguRengi }}
            className="mb-6 bg-transparent p-0 text-xs font-bold uppercase"
          >
            ← Sözlüğe dön
          </button>
        )}

        <section
          style={{
            backgroundColor: aktifTema.kartArkaPlan,
            borderColor: aktifTema.kenarlik,
            borderLeftColor: vurguRengi,
          }}
          className="mb-6 rounded border border-l-4 p-6"
        >
          <div
            style={{ color: vurguRengi }}
            className="mb-2 text-xs font-bold uppercase"
          >
            Açık Mektep Açık Erişim Dil Kaynakları Projesi
          </div>

          <h1
            style={{ color: aktifTema.yaziAna }}
            className="mb-3 text-2xl font-bold"
          >
            Çerkesce Sözlük Kaynakları
          </h1>

          <p
            style={{ color: aktifTema.yaziAlt }}
            className="m-0 text-sm leading-7"
          >
            Batı Adığece ve Doğu Kabardeyce sözlükler, akademik gramer ve
            morfoloji eserleri, çalışmalar, korpuslar ve dijital kaynaklar tek
            kanonik bibliyografik katalog altında izlenebilir biçimde
            listelenmektedir. Telif hakkı korumalı eserlerin PDF dosyaları
            herkese açık yayımlanmaz.
          </p>
        </section>

        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Katalog Kaynağı", istatistikler.toplamKaynak, vurguRengi],
            [
              "Toplam Madde",
              istatistikler.toplamMadde.toLocaleString("tr-TR"),
              vurguRengi,
            ],
            ["Batı Adığece", istatistikler.bati, vurguRengi],
            ["Doğu Kabardeyce", istatistikler.dogu, doguRengi],
          ].map(([etiket, deger, renk]) => (
            <div
              key={String(etiket)}
              style={{
                backgroundColor: aktifTema.kartArkaPlan,
                borderColor: aktifTema.kenarlik,
              }}
              className="rounded border p-4 text-center"
            >
              <div
                style={{ color: String(renk) }}
                className="text-xl font-bold"
              >
                {deger}
              </div>

              <div
                style={{ color: aktifTema.yaziAlt }}
                className="mt-1 text-xs font-medium uppercase"
              >
                {etiket}
              </div>
            </div>
          ))}
        </div>

        <section
          style={{
            backgroundColor: aktifTema.kartArkaPlan,
            borderColor: aktifTema.kenarlik,
          }}
          className="mb-6 rounded border p-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              aria-label="Kaynaklarda ara"
              value={aramaMetni}
              onChange={(event) => setAramaMetni(event.target.value)}
              placeholder="Koleksiyonda sözlük, eser, yazar veya kaynak kimliği ara..."
              style={{
                backgroundColor: aktifTema.inputArkaPlan,
                borderColor: aktifTema.kenarlik,
                color: aktifTema.yaziAna,
              }}
              className="w-full rounded border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)]"
            />

            <div className="flex flex-wrap gap-2">
              {([
                { value: "TUMU", label: "Tümü" },
                { value: "ADY", label: "Batı Adığece" },
                { value: "KBD", label: "Doğu Kabardeyce" },
              ] as const).map((filtre) => {
                const aktif = seciliDiyalekt === filtre.value;
                const renk = filtre.value === "KBD" ? doguRengi : vurguRengi;
                return (
                  <button
                    key={filtre.value}
                    type="button"
                    onClick={() => setSeciliDiyalekt(filtre.value)}
                    style={{
                      backgroundColor: aktif ? renk : "transparent",
                      borderColor: aktif ? renk : aktifTema.kenarlik,
                      color: aktif ? "#FFFFFF" : aktifTema.yaziAlt,
                    }}
                    className="rounded border px-3 py-1.5 text-xs font-bold whitespace-nowrap"
                  >
                    {filtre.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSeciliKategori("TUMU")}
              style={{
                backgroundColor: seciliKategori === "TUMU" ? aktifTema.yaziAna : "transparent",
                borderColor: seciliKategori === "TUMU" ? aktifTema.yaziAna : aktifTema.kenarlik,
                color: seciliKategori === "TUMU" ? "#FFFFFF" : aktifTema.yaziAlt,
              }}
              className="rounded border px-2.5 py-1 text-xs font-medium"
            >
              Tüm kategoriler ({CANONICAL_SOURCE_CATALOG.length})
            </button>
            {SOURCE_CATEGORIES.map((kat) => {
              const aktif = seciliKategori === kat.id;
              const adet = CANONICAL_SOURCE_CATALOG.filter((e) => e.category === kat.id).length;
              return (
                <button
                  key={kat.id}
                  type="button"
                  onClick={() => setSeciliKategori(kat.id)}
                  style={{
                    backgroundColor: aktif ? aktifTema.yaziAna : "transparent",
                    borderColor: aktif ? aktifTema.yaziAna : aktifTema.kenarlik,
                    color: aktif ? "#FFFFFF" : aktifTema.yaziAlt,
                  }}
                  className="rounded border px-2.5 py-1 text-xs font-medium"
                >
                  {kat.label} ({adet})
                </button>
              );
            })}
          </div>
        </section>

        {gruplanmisKategoriler.length === 0 ? (
          <div
            style={{
              backgroundColor: aktifTema.kartArkaPlan,
              borderColor: aktifTema.kenarlik,
            }}
            className="rounded border border-dashed p-8 text-center"
          >
            <p className="text-sm font-bold">
              Aramanızla eşleşen kaynak bulunamadı.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {gruplanmisKategoriler.map((grup) => (
              <section key={grup.id} data-category-section={grup.id}>
                <div className="mb-4">
                  <h2
                    style={{ color: aktifTema.yaziAna }}
                    className="text-xl font-bold"
                  >
                    {grup.sira}. {grup.label}{" "}
                    <span
                      style={{ color: aktifTema.yaziAlt }}
                      className="text-sm font-normal"
                    >
                      ({grup.kayitlar.length})
                    </span>
                  </h2>
                </div>

                <div className="flex flex-col gap-3">
                  {grup.kayitlar.map((entry) => {
                    const manifest = manifestForEntry(entry);
                    const cift = dilCifti(entry, manifest);
                    const count = maddeSayisi(manifest);
                    const dLabel = dialectLabel(entry.dialectScope);
                    const typeLabel = SOURCE_TYPE_LABELS[entry.sourceType] || entry.sourceType;
                    const pageEvidence = mergedPageEvidence(entry);
                    const aliases = (entry.aliases ?? []).filter((a) => a !== entry.sourceId);

                    return (
                      <article
                        key={entry.sourceId}
                        data-source-id={entry.sourceId}
                        data-source-category={entry.category}
                        data-source-aliases={entry.aliases.join(",")}
                        style={{
                          backgroundColor: aktifTema.kartArkaPlan,
                          borderColor: aktifTema.kenarlik,
                        }}
                        className="rounded border p-5"
                      >
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                          <div className="min-w-0 flex-1">
                            <div className="mb-2 flex flex-wrap gap-2">
                              {dLabel && (
                                <span
                                  style={{
                                    backgroundColor:
                                      entry.dialectScope === "ADY"
                                        ? vurguRengi
                                        : entry.dialectScope === "KBD"
                                        ? doguRengi
                                        : aktifTema.yaziAna,
                                  }}
                                  className="rounded px-2 py-1 text-[10px] font-bold text-white"
                                >
                                  {dLabel}
                                </span>
                              )}
                              {cift && (
                                <span
                                  style={{
                                    borderColor: aktifTema.kenarlik,
                                    color: aktifTema.yaziAlt,
                                  }}
                                  className="rounded border px-2 py-1 text-[10px]"
                                >
                                  {cift}
                                </span>
                              )}
                              <span
                                style={{
                                  borderColor: aktifTema.kenarlik,
                                  color: aktifTema.yaziAlt,
                                }}
                                className="rounded border px-2 py-1 text-[10px]"
                              >
                                {typeLabel}
                              </span>
                              <span
                                style={{
                                  borderColor: aktifTema.kenarlik,
                                  color: aktifTema.yaziAlt,
                                }}
                                className="rounded border px-2 py-1 text-[10px]"
                              >
                                {entry.bibliographicVerification === "verified_entry"
                                  ? "Künye doğrulandı"
                                  : entry.bibliographicVerification === "internal_reference"
                                  ? "Yerel referans"
                                  : "Kısmi künye"}
                              </span>
                            </div>

                            <h3
                              style={{ color: aktifTema.yaziAna }}
                              className="break-words text-base font-bold"
                            >
                              {entry.title}
                            </h3>

                            {entry.turkishTitle && (
                              <p
                                style={{ color: aktifTema.yaziAlt }}
                                className="mt-0.5 text-sm font-medium"
                              >
                                {entry.turkishTitle}
                              </p>
                            )}

                            <p
                              style={{ color: aktifTema.yaziAlt }}
                              className="mt-1.5 text-xs leading-relaxed"
                            >
                              <strong>Yazar / Editör:</strong>{" "}
                              {metin(entry.author, entry.editor) || "Belirtilmemiş"}
                              {" • "}
                              <strong>Yayıncı / Kurum:</strong>{" "}
                              {metin(entry.publisher) || "Belirtilmemiş"}
                              {" • "}
                              <strong>Yıl:</strong>{" "}
                              {metin(entry.year) || "Doğrulanmadı"}
                            </p>

                            {entry.editorialBoard && entry.editorialBoard.length > 0 && (
                              <p
                                style={{ color: aktifTema.yaziAlt }}
                                className="mt-1 text-xs leading-relaxed"
                              >
                                <strong>Yayın Kurulu:</strong>{" "}
                                {entry.editorialBoard.join(", ")}
                              </p>
                            )}

                            {entry.volumes && entry.volumes.length > 0 && (
                              <ul
                                style={{ color: aktifTema.yaziAlt }}
                                className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5"
                              >
                                {entry.volumes.map((vol) => (
                                  <li key={vol}>{vol}</li>
                                ))}
                              </ul>
                            )}

                            {entry.citation && (
                              <p
                                style={{ color: aktifTema.yaziAlt }}
                                className="mt-2 text-xs leading-6"
                              >
                                {entry.citation}
                              </p>
                            )}

                            <p
                              style={{ color: aktifTema.yaziAlt }}
                              className="mt-1.5 text-[11px]"
                            >
                              <strong>Kullanım alanı:</strong>{" "}
                              {entry.usageAreas
                                .map((u) => USAGE_LABELS[u] || u)
                                .join(", ")}
                              {entry.sourceFamily && (
                                <>
                                  {" • "}
                                  <strong>Kaynak ailesi:</strong> {entry.sourceFamily}
                                </>
                              )}
                            </p>

                            {aliases.length > 0 && (
                              <p
                                style={{ color: aktifTema.yaziAlt }}
                                className="mt-1 break-words text-[10px] opacity-80"
                              >
                                <strong>Takma ad / kaynak kimliği:</strong>{" "}
                                {entry.sourceId}, {aliases.join(", ")}
                              </p>
                            )}

                            {entry.dictionaryFile && (
                              <p
                                style={{ color: aktifTema.yaziAlt }}
                                className="mt-1 break-all text-[10px] opacity-70"
                              >
                                {entry.dictionaryFile}
                              </p>
                            )}

                            {entry.note && (
                              <p
                                style={{ color: aktifTema.yaziAlt }}
                                className="mt-1 text-[11px] italic"
                              >
                                {entry.note}
                              </p>
                            )}

                            {entry.copyrightNote && (
                              <p
                                style={{ color: aktifTema.yaziAlt }}
                                className="mt-1 text-[10px] opacity-80"
                              >
                                {entry.copyrightNote}
                              </p>
                            )}

                            {entry.url && (
                              <a
                                href={entry.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: vurguRengi }}
                                className="mt-1.5 inline-block text-xs font-medium underline"
                              >
                                {entry.url}
                              </a>
                            )}
                          </div>

                          {count > 0 && (
                            <div className="shrink-0 text-right">
                              <div
                                style={{ color: vurguRengi }}
                                className="text-sm font-bold"
                              >
                                {count.toLocaleString("tr-TR")} madde
                              </div>
                              <div
                                style={{ color: aktifTema.yaziAlt }}
                                className="text-[10px] uppercase"
                              >
                                Kayıtlı
                              </div>
                            </div>
                          )}
                        </div>

                        {pageEvidence.length > 0 && (
                          <div className="mt-4">
                            <h4
                              style={{ color: aktifTema.yaziAna }}
                              className="text-xs font-bold uppercase"
                            >
                              Morfem sayfa kanıtları ({pageEvidence.length})
                            </h4>
                            <ol className="mt-2 flex flex-col gap-2">
                              {pageEvidence.map((evidence) => (
                                <li
                                  key={`${evidence.originSourceId}-${evidence.recordId}-${evidence.locator}-${evidence.form}`}
                                  style={{
                                    borderColor: aktifTema.kenarlik,
                                    color: aktifTema.yaziAlt,
                                  }}
                                  className="rounded border p-3 text-xs leading-5"
                                >
                                  <div className="flex flex-wrap items-center gap-2">
                                    <strong style={{ color: aktifTema.yaziAna }}>
                                      {evidence.recordId}
                                      {evidence.proposedId
                                        ? ` → ${evidence.proposedId}`
                                        : ""}
                                    </strong>
                                    <span>{evidence.locator}</span>
                                    <span>
                                      {evidence.relation === "contrast"
                                        ? "Ayırt edici kanıt"
                                        : "Destekleyen kanıt"}
                                    </span>
                                  </div>
                                  <p className="mt-1">{evidence.summary}</p>
                                </li>
                              ))}
                            </ol>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
