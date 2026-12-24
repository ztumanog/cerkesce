'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Badge, Box, Button, Callout, Card, Flex, Heading,
  ScrollArea, Select, Separator, Spinner, Table, Text, TextField,
} from '@radix-ui/themes';
import {
  applyCefrFilters, EMPTY_FILTER,
  type CefrFilterQuery, type CefrInventoryRow, type CefrInventorySummary,
} from '@/lib/linguistic/cefrInventoryModel';
import { buildCsv, downloadBlob, exportXlsx } from '@/lib/linguistic/cefrExport';

const SOURCE_LABEL: Record<string, string> = {
  concept: 'kavram', lexeme: 'lexeme', variants: 'varyant',
  dialect: 'diyalekt', common: 'ortak', null: '—',
};
const src = (v: string | null) => SOURCE_LABEL[String(v)] ?? '—';
const editHref = (conceptId: string) => `/admin/curation/single?concept=${conceptId}`;

const HEADERS = ['Seviye', 'Bölüm', 'Taksonomi', 'Kavram ID', 'TR', 'EN', 'KBD', 'ADY', 'Kaynak'];
const Missing = () => <Badge color="red" variant="soft" size="1">eksik</Badge>;

function FilterSelect({ value, onChange, placeholder, options }: {
  value: string; onChange: (v: string) => void; placeholder: string;
  options: { value: string; label: string }[];
}) {
  return (
    <Select.Root value={value || '__all'} onValueChange={(v) => onChange(v === '__all' ? '' : v)}>
      <Select.Trigger placeholder={placeholder} />
      <Select.Content>
        <Select.Item value="__all">{placeholder}</Select.Item>
        {options.map((o) => <Select.Item key={o.value} value={o.value}>{o.label}</Select.Item>)}
      </Select.Content>
    </Select.Root>
  );
}

export default function CefrEnvanterPage() {
  const [rows, setRows] = useState<CefrInventoryRow[]>([]);
  const [summary, setSummary] = useState<CefrInventorySummary | null>(null);
  const [filter, setFilter] = useState<CefrFilterQuery>(EMPTY_FILTER);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unauthorized' | 'error'>('loading');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch('/api/admin/cefr/inventory', { credentials: 'same-origin' })
      .then(async (r) => {
        if (!alive) return;
        if (!r.ok) { setStatus(r.status === 401 || r.status === 403 ? 'unauthorized' : 'error'); return; }
        const d = await r.json();
        setRows(d.rows ?? []); setSummary(d.summary ?? null); setStatus('ready');
      })
      .catch(() => alive && setStatus('error'));
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => applyCefrFilters(rows, filter), [rows, filter]);
  const stamp = () => new Date().toISOString().slice(0, 10);
  const onCsv = () => downloadBlob(
    new Blob([buildCsv(filtered)], { type: 'text/csv;charset=utf-8;' }),
    `cefr-envanter-${stamp()}.csv`);
  const onXlsx = async () => {
    setBusy(true);
    try {
      await exportXlsx(filtered, `cefr-envanter-${stamp()}.xlsx`);
    } catch (e) { console.error('[cefr-export] xlsx', e); setStatus('error'); }
    finally { setBusy(false); }
  };

  if (status === 'unauthorized') return (
    <Box p="8">
      <Heading size="5" mb="2">CEFR Envanteri</Heading>
      <Text as="p" size="2" color="gray" mb="4">Bu ekran için yönetici oturumu gerekir.</Text>
      <Flex gap="2">
        <Button asChild variant="soft" color="gray"><Link href="/admin/yonetim">← Geri dön</Link></Button>
        <Button asChild variant="soft"><Link href="/admin/giris">Yönetici girişine dön</Link></Button>
      </Flex>
    </Box>
  );

  return (
    <Box p="6">
      <Flex direction="column" gap="4">
        <Flex justify="between" align="start" gap="3" wrap="wrap">
          <Box>
            <Heading size="7">CEFR Envanteri</Heading>
            <Text as="p" size="2" color="gray" mt="1">
              {summary
                ? `${summary.recordCount} kayıt · ${summary.conceptCount} kavram · ${summary.missing.lexemes} lexemesiz · ${summary.crossLevelRepeats} çapraz seviye tekrarı`
                : 'Yükleniyor…'}
            </Text>
          </Box>
          <Button asChild variant="soft" color="gray">
            <Link href="/admin/yonetim">← Geri dön</Link>
          </Button>
        </Flex>

        {summary && (
          <Flex gap="2" wrap="wrap">
            {([['TR', summary.missing.tr], ['EN', summary.missing.en],
            ['KBD', summary.missing.kbd], ['ADY', summary.missing.ady]] as const).map(([label, n]) => (
              <Badge key={label} size="2" variant="soft" color={n ? 'red' : 'green'}>
                {label} eksik: {n}
              </Badge>
            ))}
          </Flex>
        )}

        <Card>
          <Flex gap="3" wrap="wrap" align="center">
            <Box style={{ flex: '1 1 260px' }}>
              <TextField.Root placeholder="Kavram ID / TR / EN / KBD / ADY ara"
                value={filter.q} onChange={(e) => setFilter({ ...filter, q: e.target.value })} />
            </Box>
            <FilterSelect placeholder="Tüm seviyeler" value={filter.level}
              onChange={(v) => setFilter({ ...filter, level: v })}
              options={Object.keys(summary?.levels ?? {}).sort().map((l) => ({ value: l, label: l }))} />
            <FilterSelect placeholder="Tüm bölümler" value={filter.section}
              onChange={(v) => setFilter({ ...filter, section: v })}
              options={(summary?.sections ?? []).map((s) => ({ value: s, label: s }))} />
            <FilterSelect placeholder="Tüm taksonomi durumları" value={filter.taxonomyStatus}
              onChange={(v) => setFilter({ ...filter, taxonomyStatus: v })}
              options={(summary?.taxonomyStatuses ?? []).map((s) => ({ value: s, label: s }))} />
            <FilterSelect placeholder="Eksik alan filtresi yok" value={filter.onlyMissing}
              onChange={(v) => setFilter({ ...filter, onlyMissing: v as CefrFilterQuery['onlyMissing'] })}
              options={['tr', 'en', 'kbd', 'ady'].map((s) => ({ value: s, label: `${s.toUpperCase()} eksik` }))} />
            <Button variant="ghost" color="gray" onClick={() => setFilter(EMPTY_FILTER)}>Temizle</Button>
          </Flex>
          <Separator size="4" my="3" />
          {status === 'ready' && (
            <Flex gap="2" align="center" wrap="wrap">
              <Button variant="soft" onClick={onCsv}>⬇ CSV ({filtered.length})</Button>
              <Button variant="soft" onClick={onXlsx} disabled={busy}>
                {busy ? <><Spinner /> Hazırlanıyor…</> : `⬇ XLSX (${filtered.length})`}
              </Button>
              <Text size="1" color="gray">Toplam {rows.length} kayıt · dışa aktarılan {filtered.length}</Text>
            </Flex>
          )}
        </Card>

        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <ScrollArea type="auto" scrollbars="both" style={{ maxHeight: '70vh' }}>
            <Table.Root size="1" variant="ghost">
              <Table.Header>
                <Table.Row>
                  {HEADERS.map((h) => (
                    <Table.ColumnHeaderCell key={h} style={{ whiteSpace: 'nowrap' }}>{h}</Table.ColumnHeaderCell>
                  ))}
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {filtered.map((r) => (
                  <Table.Row key={r.rowId}>
                    <Table.Cell><Badge variant="soft">{r.level}</Badge></Table.Cell>
                    <Table.Cell>{r.section}</Table.Cell>
                    <Table.Cell><code>{r.taxonomyStatus}</code></Table.Cell>
                    <Table.Cell>
                      <Link href={editHref(r.conceptId)}>
                        <code style={{ cursor: 'pointer', textDecoration: 'underline' }}>{r.conceptId}</code>
                      </Link>
                      {r.isCrossLevelRepeat && <Badge ml="1" color="gray" variant="soft" size="1">↻ tekrar</Badge>}
                    </Table.Cell>
                    <Table.Cell>{r.tr || <Missing />}</Table.Cell>
                    <Table.Cell>{r.en || <Missing />}</Table.Cell>
                    <Table.Cell>{r.kbd.join(' | ') || <Missing />}</Table.Cell>
                    <Table.Cell>{r.ady.join(' | ') || <Missing />}</Table.Cell>
                    <Table.Cell>
                      <Text size="1" color="gray" style={{ whiteSpace: 'nowrap' }}>
                        TR:{src(r.trSource)} · EN:{src(r.enSource)} · KBD:{src(r.kbdSource)} · ADY:{src(r.adySource)}
                      </Text>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
            {status === 'loading' && (
              <Flex p="6" justify="center" gap="2" align="center">
                <Spinner /><Text size="2" color="gray">Envanter yükleniyor…</Text>
              </Flex>
            )}
            {status === 'ready' && filtered.length === 0 && (
              <Flex p="6" justify="center"><Text size="2" color="gray">Filtreye uyan kayıt yok.</Text></Flex>
            )}
          </ScrollArea>
        </Card>

        {status === 'error' && (
          <Callout.Root color="red">
            <Callout.Text>Envanter yüklenemedi. Oturumunuz geçerli mi?</Callout.Text>
          </Callout.Root>
        )}
      </Flex>
    </Box>
  );
}




