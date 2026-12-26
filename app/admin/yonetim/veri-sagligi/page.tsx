import {
  formatGeneratedAt,
  isDataHealthStale,
  isGovReportStale,
  loadDataHealthV2Report,
  loadGovReport,
  type HealthReport,
} from '@/infra/governance/govReports';
import VeriSagligiClient from '@/components/governance/VeriSagligiClient';

/**
 * ADR-GOV-016 / AG-DICT-DATA-HEALTH-032 — Veri Sağlığı (/admin/yonetim/veri-sagligi)
 *
 * Öncelikli olarak public/admin-reports/data-health.json (data-health-v2) raporunu
 * okur; eksik veya geçersizse mevcut health.json ile güvenli geri dönüş sağlar.
 * RULE-01: salt okunur; tarayıcıda 48k+ kayıt yeniden hesaplanmaz.
 */

export const dynamic = 'force-dynamic';

export default function VeriSagligiPage() {
  const { report: dataHealth, status: dataHealthStatus } = loadDataHealthV2Report();
  const legacyHealth = loadGovReport<HealthReport>('health.json');

  const generatedAt = dataHealth?.generatedAt ?? legacyHealth?.generatedAt ?? null;
  const stale = dataHealth
    ? isDataHealthStale(dataHealth)
    : legacyHealth
      ? isGovReportStale(legacyHealth)
      : false;

  return (
    <VeriSagligiClient
      dataHealth={dataHealth}
      dataHealthStatus={dataHealthStatus}
      legacyHealth={legacyHealth}
      stale={stale}
      formattedGeneratedAt={generatedAt ? formatGeneratedAt(generatedAt) : null}
    />
  );
}
