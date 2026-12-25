"use client";
import Link from "next/link";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { resolveConceptDeepLink } from "../../../../src/lib/curation/conceptDeepLink";
import {
  Badge, Box, Button, Callout, Card, Flex, Heading,
  ScrollArea, Separator, Spinner, Text, TextField,
} from "@radix-ui/themes";
import ImportExport from "./ImportExport";
import EditForm, { type LexemeEditInitial } from "../[id]/EditForm";
import FamilyList from "../[id]/FamilyList";
import { buildLexemeEditInitial } from "@/lib/curation/buildLexemeEditInitial";

type Lexeme = { id: string; [key: string]: unknown };
type FamilyInfo = NonNullable<LexemeEditInitial["resolvedFamily"]>;
const SIZE = 50;

function isObject(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}
function text(v: unknown): string {
  if (Array.isArray(v)) return v.map((x) => String(x ?? "").trim()).filter(Boolean).join(", ");
  return typeof v === "string" ? v : v != null ? String(v) : "";
}
function translations(r: Lexeme | null): Record<string, unknown> {
  return r && isObject(r.translations) ? r.translations : {};
}
function rootsText(r: Lexeme | null): string {
  if (Array.isArray(r?.rootIds)) return r.rootIds.map(text).filter(Boolean).join(", ");
  return text(r?.rootIds ?? r?.rootId);
}
function isSorunlu(r: Lexeme): boolean {
  return text(translations(r).tr).includes("?")
    || text(r.literalMeaning).includes("<")
    || !text(r.conceptId);
}
function sorunNedeni(r: Lexeme): string {
  const o: string[] = [];
  if (text(translations(r).tr).includes("?")) o.push("tr'de ?");
  if (text(r.literalMeaning).includes("<")) o.push("literal'de HTML");
  if (!text(r.conceptId)) o.push("conceptId boş");
  return o.join(" - ");
}

function SinglePageContent() {
  const searchParams = useSearchParams();
  const conceptParam = searchParams.get("concept") ?? "";
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const [lexemes, setLexemes] = useState<Lexeme[]>([]);
  const [rootsMap, setRootsMap] = useState<Map<string, string>>(() => new Map());
  const [familiesMap, setFamiliesMap] = useState<Map<string, FamilyInfo>>(() => new Map());
  const [selectedId, setSelectedId] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [queueMessage, setQueueMessage] = useState("");
  const [savedNotice, setSavedNotice] = useState("");
  const [onlyBad, setOnlyBad] = useState(false);
  const [queueOpen, setQueueOpen] = useState(true);
  const [importOpen, setImportOpen] = useState(false);
  const [formDirty, setFormDirty] = useState(false);
  const [deepLinkMiss, setDeepLinkMiss] = useState("");
  const [saveVersion, setSaveVersion] = useState(0);

  useEffect(() => {
    const c = new AbortController();
    async function load() {
      try {
        const [lexRes, rootsRes, wfRes] = await Promise.all([
          fetch("/data/linguistic/lexemes.json", { cache: "no-store", signal: c.signal }),
          fetch("/data/linguistic/roots.json", { cache: "no-store", signal: c.signal }).catch(() => null),
          fetch("/data/linguistic/word_families.json", { cache: "no-store", signal: c.signal }).catch(() => null),
        ]);
        if (!lexRes.ok) throw new Error("Veri alınamadı (" + lexRes.status + ").");
        const raw: unknown = await lexRes.json();
        const records = Array.isArray(raw) ? raw : isObject(raw) ? raw.lexemes : undefined;
        if (!Array.isArray(records) || !records.length) throw new Error("Lexeme verisi boş veya geçersiz.");

        const seen = new Set<string>();
        const deduped: Lexeme[] = [];
        const dups: string[] = [];
        for (const r of records) {
          if (!isObject(r) || typeof r.id !== "string" || !r.id) continue;
          if (seen.has(r.id)) { dups.push(r.id); continue; }
          seen.add(r.id); deduped.push(r as Lexeme);
        }

        const nextRoots = new Map<string, string>();
        if (rootsRes?.ok) {
          try {
            const p: unknown = await rootsRes.json();
            const list = Array.isArray(p) ? p : isObject(p) && Array.isArray(p.roots) ? p.roots : [];
            for (const item of list)
              if (isObject(item) && typeof item.id === "string" && typeof item.form === "string")
                nextRoots.set(item.id, item.form);
          } catch { /* roots okunamazsa devam */ }
        }

        const nextFamilies = new Map<string, FamilyInfo>();
        if (wfRes?.ok) {
          try {
            const p: unknown = await wfRes.json();
            const list = Array.isArray(p) ? p
              : isObject(p) ? (Array.isArray(p.families) ? p.families
                : Array.isArray(p.wordFamilies) ? p.wordFamilies : []) : [];
            for (const item of list)
              if (isObject(item) && typeof item.id === "string")
                nextFamilies.set(item.id, {
                  id: item.id,
                  rootForm: typeof item.rootForm === "string" ? item.rootForm : "",
                  rootId: typeof item.rootId === "string" ? item.rootId : "",
                  name: typeof item.name === "string" ? item.name : "",
                  memberCount: Array.isArray(item.lexemeIds) ? item.lexemeIds.length : 0,
                });
          } catch { /* aileler okunamazsa devam */ }
        }

        if (!c.signal.aborted) {
          setLexemes(deduped); setRootsMap(nextRoots); setFamiliesMap(nextFamilies);
          setSelectedId(deduped[0].id);
          if (dups.length)
            setQueueMessage(`Uyarı: ${dups.length} tekrarlı kimlik atlandı (örn: ${dups.slice(0, 3).join(", ")}). İlk kayıt korundu.`);
        }
      } catch (e) {
        if (!c.signal.aborted) setError(e instanceof Error ? e.message : "Veri yüklenemedi.");
      } finally {
        if (!c.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => c.abort();
  }, []);

  const lexemesRef = useRef<Lexeme[]>([]);
  lexemesRef.current = lexemes;
  const hasLexemes = lexemes.length > 0;

  useEffect(() => {
    if (!hasLexemes) return;
    const list = lexemesRef.current;
    const searchStr = conceptParam ? `?concept=${encodeURIComponent(conceptParam)}` : "";
    const res = resolveConceptDeepLink(searchStr, list as unknown as Record<string, unknown>[]);
    if (res.kind === "match") {
      setSelectedId(res.id);
      setDeepLinkMiss("");
    } else if (res.kind === "miss") {
      setSelectedId(list[0].id);
      setDeepLinkMiss(res.requested);
    } else {
      setSelectedId(list[0].id);
      setDeepLinkMiss("");
    }
  }, [hasLexemes, conceptParam]);

  useEffect(() => {
    if (!formDirty) return;
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [formDirty]);

  const sorunluCount = useMemo(() => lexemes.filter(isSorunlu).length, [lexemes]);

  const filtered = useMemo(() => {
    const s = query.trim().toLocaleLowerCase("tr");
    return lexemes.filter((r) => {
      if (onlyBad && !isSorunlu(r)) return false;
      if (!s) return true;
      const tr = translations(r);
      const dv = isObject(r.dialectVariants) ? r.dialectVariants : {};
      const fields = [r.id, text(r.form), text(dv.adyghe), text(dv.kabardian),
        text(r.meaning), text(tr.tr), text(tr.en), text(tr.ru), text(tr.ar),
        rootsText(r), text(r.wordFamilyId), text(r.conceptId)];
      return fields.some((f) => f && f.toLocaleLowerCase("tr").includes(s));
    });
  }, [lexemes, query, onlyBad]);

  const pages = Math.max(1, Math.ceil(filtered.length / SIZE));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice((currentPage - 1) * SIZE, currentPage * SIZE);
  const selected = useMemo(() => lexemes.find((r) => r.id === selectedId) ?? null, [lexemes, selectedId]);

  const selectById = useCallback((id: string) => {
    if (!id || id === selectedId) return;
    if (formDirty && !window.confirm("Kaydedilmemiş taslak var. Taslağı bırakıp diğer kelimeye geçilsin mi?")) return;
    setSelectedId(id); setDeepLinkMiss(""); setFormDirty(false); setSavedNotice(""); setError("");
  }, [selectedId, formDirty]);

  const editInitial = useMemo(() => {
    if (!selected) return null;
    const wfId = text(selected.wordFamilyId).trim();
    const firstRootId = Array.isArray(selected.rootIds)
      ? text(selected.rootIds[0]).trim()
      : text(selected.rootId ?? selected.rootIds).split(",")[0]?.trim() ?? "";
    return buildLexemeEditInitial(selected, {
      resolvedFamily: wfId ? familiesMap.get(wfId) : undefined,
      resolvedRootForm: firstRootId ? rootsMap.get(firstRootId) : undefined,
    });
  }, [selected, familiesMap, rootsMap]);

  const selectedWfId = text(selected?.wordFamilyId).trim();
  const familyMembers = useMemo(() => {
    if (!selectedWfId) return [];
    return lexemes
      .filter((l) => text(l.wordFamilyId).trim() === selectedWfId)
      .map((l) => ({ id: l.id, form: text(l.form) || l.id, conceptId: text(l.conceptId) || undefined }))
      .sort((a, b) => a.form.localeCompare(b.form, "tr"));
  }, [lexemes, selectedWfId]);

  const handleSaved = useCallback((updatedLexeme: Record<string, any>, appliedFields: string[]) => {
    if (typeof updatedLexeme?.id === "string")
      setLexemes((prev) => prev.map((x) => (x.id === updatedLexeme.id ? (updatedLexeme as Lexeme) : x)));
    setFormDirty(false);
    setSaveVersion((v) => v + 1);
    setSavedNotice(appliedFields.length > 0
      ? `Uygulandı (${updatedLexeme.id}): ${appliedFields.join(", ")} — liste güncellendi.`
      : `Kayıt güncellendi (${updatedLexeme.id}).`);
  }, []);

  if (!mounted) return null;

  const chips: [string, string, any][] = selected ? [
    [selected.id, "", "gray"],
    [text(selected.dialect ?? selected.lehce), "", "purple"],
    [`Aile: ${selectedWfId || "—"}`, "", "gray"],
    [text(selected.conceptId) ? `Kavram: ${text(selected.conceptId)}` : "", "", "blue"],
    [text(selected.partOfSpeech ?? selected.pos), "", "gray"],
    [text(selected.etymologyType), "", "amber"],
    [rootsText(selected) ? `Kök: ${rootsText(selected)}` : "", "", "gray"],
  ] : [];

  return (
    <Box p="4" style={{ flex: 1, minWidth: 0 }}>
      <Flex direction="column" gap="4">
        <Flex justify="between" align="center" wrap="wrap" gap="3">
          <Box>
            <Heading size="6">Kelime İnceleme</Heading>
            <Text size="2" color="gray">
              {lexemes.length.toLocaleString("tr-TR")} kelime · {sorunluCount.toLocaleString("tr-TR")} sorunlu
            </Text>
          </Box>
          <Flex gap="2">
            <Button variant="soft" color="gray" onClick={() => setImportOpen((v) => !v)}>
              📦 JSON / CSV {importOpen ? "▲" : "▼"}
            </Button>
            <Button asChild variant="soft" color="gray"><Link href="/admin">← Geri dön</Link></Button>
          </Flex>
        </Flex>

        {deepLinkMiss && (
          <Callout.Root color="amber" role="alert">
            <Callout.Text>
              Kavram bulunamadı: <strong>{deepLinkMiss}</strong>. İlk kayıt gösteriliyor.
            </Callout.Text>
          </Callout.Root>
        )}

        {importOpen && (
          <Card>
            <Text size="2" weight="bold">İndir / Yükle ({filtered.length.toLocaleString("tr-TR")} kayıt)</Text>
            <Separator size="4" my="3" />
            <ImportExport lexemes={lexemes} filtered={filtered} onDone={() => window.location.reload()} />
          </Card>
        )}

        <Flex gap="4" align="start" wrap="wrap">
          <Card className="lg:sticky lg:top-14" style={{ width: 330, maxWidth: "100%", flexShrink: 0 }}>
            <Flex justify="between" align="start" gap="2">
              <Box>
                <Heading size="3">
                  İnceleme Kuyruğu{" "}
                  <Badge variant="soft">{filtered.length.toLocaleString("tr-TR")}</Badge>
                </Heading>
                <Text size="1" color="gray">
                  {lexemes.length.toLocaleString("tr-TR")} kelime ·{" "}
                  <Text color="red" weight="bold">{sorunluCount.toLocaleString("tr-TR")} sorunlu</Text>
                </Text>
              </Box>
              <Button size="1" variant="soft" color="gray" onClick={() => setQueueOpen((v) => !v)}>
                {queueOpen ? "Gizle ▲" : "Göster ▼"}
              </Button>
            </Flex>

            {queueOpen && (
              <Flex direction="column" gap="3" mt="3">
                <Flex gap="2">
                  <Button style={{ flex: 1 }} variant={!onlyBad ? "solid" : "soft"}
                    color={!onlyBad ? undefined : "gray"}
                    onClick={() => { setOnlyBad(false); setPage(1); }}>Tümü</Button>
                  <Button style={{ flex: 1 }} variant={onlyBad ? "solid" : "soft"} color="red"
                    onClick={() => { setOnlyBad(true); setPage(1); }}>
                    Sorunlu ({sorunluCount})
                  </Button>
                </Flex>
                <TextField.Root placeholder="Kelime, anlam, kimlik ara..." value={query}
                  onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
                <ScrollArea type="auto" scrollbars="vertical" style={{ maxHeight: "52vh" }}>
                  <Flex direction="column" gap="2" pr="2">
                    {visible.map((r) => {
                      const active = selectedId === r.id;
                      const bad = isSorunlu(r);
                      return (
                        <Card key={r.id} asChild variant={active ? "classic" : "surface"}
                          style={active ? { outline: "2px solid var(--accent-9)" } : undefined}>
                          <button type="button" aria-pressed={active} onClick={() => selectById(r.id)}
                            style={{ textAlign: "left", cursor: "pointer", width: "100%" }}>
                            <Flex justify="between" align="baseline" gap="2">
                              <Text weight="bold" size="2" dir="auto" truncate>{text(r.form) || r.id}</Text>
                              <Text size="1" color="gray" style={{ fontFamily: "monospace" }}>{r.id}</Text>
                            </Flex>
                            <Flex justify="between" align="center" gap="2" mt="1">
                              <Text size="1" color="gray" truncate>{text(translations(r).tr) || "—"}</Text>
                              {bad && <Badge color="red" variant="soft" size="1">{sorunNedeni(r)}</Badge>}
                            </Flex>
                          </button>
                        </Card>
                      );
                    })}
                    {loading && (
                      <Flex justify="center" gap="2" align="center" py="4">
                        <Spinner /><Text size="1" color="gray">Kuyruk yükleniyor...</Text>
                      </Flex>
                    )}
                    {!loading && !visible.length && (
                      <Text size="1" color="gray" align="center">Eşleşen kayıt yok.</Text>
                    )}
                  </Flex>
                </ScrollArea>
                <Separator size="4" />
                <Flex justify="between" align="center">
                  <Button size="1" variant="soft" color="gray" disabled={currentPage === 1}
                    onClick={() => setPage(currentPage - 1)}>Önceki</Button>
                  <Text size="1" weight="bold">{currentPage} / {pages}</Text>
                  <Button size="1" variant="soft" color="gray" disabled={currentPage === pages}
                    onClick={() => setPage(currentPage + 1)}>Sonraki</Button>
                </Flex>
              </Flex>
            )}
          </Card>

          <Box style={{ flex: "1 1 560px", minWidth: 0 }}>
            <Flex direction="column" gap="4">
              {error && <Callout.Root color="red" role="alert"><Callout.Text>{error}</Callout.Text></Callout.Root>}
              {queueMessage && <Callout.Root color="blue" role="status"><Callout.Text>{queueMessage}</Callout.Text></Callout.Root>}
              {savedNotice && <Callout.Root color="green" role="status"><Callout.Text>{savedNotice}</Callout.Text></Callout.Root>}

              {loading ? (
                <Card>
                  <Flex direction="column" align="center" gap="2" py="6">
                    <Spinner size="3" />
                    <Text weight="bold" size="2">Kayıtlar, kökler ve kelime aileleri yükleniyor...</Text>
                    <Text size="1" color="gray">Seçili kayıt birazdan tam düzenleme formuyla açılacak.</Text>
                  </Flex>
                </Card>
              ) : selected && editInitial ? (
                <>
                  <Card>
                    <Flex justify="between" align="start" gap="3" wrap="wrap">
                      <Box style={{ minWidth: 0 }}>
                        <Heading size="7" dir="auto">{text(selected.form) || selected.id}</Heading>
                        {text(selected.ipa) && (
                          <Text as="p" color="gray" mt="1" dir="auto">/{text(selected.ipa)}/</Text>
                        )}
                      </Box>
                      <Flex gap="2" align="center">
                        {text(selected.status) && (
                          <Badge color="green" variant="soft" size="2">{text(selected.status)}</Badge>
                        )}
                        <Button asChild size="1" variant="soft" color="gray">
                          <Link href={`/admin/curation/${encodeURIComponent(selected.id)}`}>
                            Tam sayfada aç ↗
                          </Link>
                        </Button>
                      </Flex>
                    </Flex>
                    {text(selected.meaning) && (
                      <Text as="p" size="2" mt="3">
                        <Text color="gray" weight="bold">Anlam: </Text>{text(selected.meaning)}
                      </Text>
                    )}
                    <Flex gap="2" wrap="wrap" mt="3">
                      {chips.filter(([label]) => label).map(([label, , color]) => (
                        <Badge key={label} color={color} variant="soft">{label}</Badge>
                      ))}
                    </Flex>
                  </Card>

                  <Card>
                    <EditForm
                      key={`${selected.id}:${saveVersion}`}
                      lexemeId={selected.id}
                      initial={editInitial}
                      showDraftDownload
                      onDirtyChange={setFormDirty}
                      onSaved={handleSaved}
                    />
                  </Card>

                  <Card>
                    <Heading size="3">
                      Aile: {selectedWfId || "—"}{" "}
                      <Text color="gray" size="2">({familyMembers.length} üye)</Text>
                    </Heading>
                    <Separator size="4" my="3" />
                    <FamilyList members={familyMembers} currentId={selected.id}
                      familyId={selectedWfId} onSelectMember={selectById} />
                  </Card>
                </>
              ) : (
                <Card><Text size="2" color="gray">Düzenlemek için soldaki kuyruktan bir kayıt seçin.</Text></Card>
              )}
            </Flex>
          </Box>
        </Flex>
      </Flex>
    </Box>
  );
}

export default function SinglePage() {
  return (
    <Suspense fallback={null}>
      <SinglePageContent />
    </Suspense>
  );
}
