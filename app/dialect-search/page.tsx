"use client";
import { useState } from "react";
import Link from "next/link";
import { Box, Flex, Text, TextField, Button, Card, Badge } from "@radix-ui/themes";

type Result = {
  id: string;
  form: string;
  conceptId: string;
  dialect: { adyghe: string; kabardian: string };
  root: { id: string; form: string } | null;
  family: { id: string } | null;
  synonyms: string[];
  senses: { tr: string; en: string; ru: string }[];
};

export default function DialectSearchPage() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function search() {
    const query = q.trim();
    if (!query) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/dialect-search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "hata");
      setResults(data.results || []);
    } catch (e: any) {
      setError(e.message || "hata");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box style={{ maxWidth: 720, margin: "0 auto", padding: 24 }}>
      <Text size="6" weight="bold">Lehçeler Arası Arama</Text>
      <Text size="2" color="gray" style={{ display: "block", marginTop: 4 }}>
        Bir kelime yaz — Adıgece + Kabardayca karşılığı, kök, aile ve kavram gelsin.
      </Text>
      <Flex gap="2" style={{ marginTop: 16 }}>
        <TextField.Root
          placeholder="örn. бжэ"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") search(); }}
          style={{ flex: 1 }}
        />
        <Button onClick={search} disabled={loading}>
          {loading ? "Aranıyor..." : "Ara"}
        </Button>
      </Flex>
      {error && <Text color="red" size="2" style={{ display: "block", marginTop: 12 }}>{error}</Text>}
      {!loading && !error && results.length === 0 && q.trim() && (
        <Text size="2" color="gray" style={{ display: "block", marginTop: 16 }}>Sonuç yok.</Text>
      )}
      <Flex direction="column" gap="3" style={{ marginTop: 20 }}>
        {results.map((r) => (
          <Card key={r.id}>
            <Flex direction="column" gap="2">
              <Flex gap="2" align="center" wrap="wrap">
                <Text size="5" weight="bold">{r.form}</Text>
                {r.conceptId && (
                  <Link href={`/kavram/${r.conceptId}`}>
                    <Badge color="blue" style={{ cursor: "pointer" }}>{r.conceptId}</Badge>
                  </Link>
                )}
              </Flex>
              <Flex gap="2" wrap="wrap">
                {r.dialect.adyghe && <Badge color="green">ADY: {r.dialect.adyghe}</Badge>}
                {r.dialect.kabardian && <Badge color="orange">KBD: {r.dialect.kabardian}</Badge>}
              </Flex>
              <Text size="2" color="gray">
                {r.root ? `Kök: ${r.root.form} (${r.root.id})` : "Kök: —"}
                {r.family ? `  ·  Aile: ${r.family.id}` : ""}
              </Text>
              {r.senses.map((s, i) => (
                <Text key={i} size="2">
                  {s.tr}
                  {s.en ? `  ·  ${s.en}` : ""}
                  {s.ru ? `  ·  ${s.ru}` : ""}
                </Text>
              ))}
              {r.synonyms.length > 0 && (
                <Text size="2" color="gray">Eşanlam: {r.synonyms.join(", ")}</Text>
              )}
            </Flex>
          </Card>
        ))}
      </Flex>
    </Box>
  );
}
