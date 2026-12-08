import { AdrValidator } from '../governance/AdrValidator';
import { PhaseStatusValidator } from '../governance/PhaseStatusValidator';
import { DocumentationConsistencyChecker } from '../governance/DocumentationConsistencyChecker';

export interface GovernanceRisk {
  area: 'adr' | 'phase' | 'doc';
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  score: number;
  description: string;
  recommendation: string;
}

export interface GovernanceRiskReport {
  timestamp: string;
  risks: GovernanceRisk[];
  totalRiskScore: number;
  status: 'ok' | 'warning' | 'critical';
}

export class GovernanceRiskEngine {
  static evaluate(): GovernanceRiskReport {
    const risks: GovernanceRisk[] = [];

    // ADR riski
    const adr = AdrValidator.validate();
    const detailedAdrIssues: string[] = Array.isArray((adr as any).issues) && (adr as any).issues.length > 0
      ? (adr as any).issues
      : [
          ...adr.missing.map((m) => `Eksik ADR dosyasi: ${m}`),
          ...adr.orphaned.map((o) => `Indekste olmayan ADR dosyasi: ${o}`),
          ...adr.duplicates.map((d) => `Mukerrer ADR kaydi: ${d}`),
        ];

    if (detailedAdrIssues.length > 0) {
      const score = Math.min(100, detailedAdrIssues.length * 5);
      const riskLevel = score > 50 ? 'critical' : score > 25 ? 'high' : score > 10 ? 'medium' : 'low';
      const summaryText = detailedAdrIssues.join(' | ');
      const targetNames = [...adr.missing, ...adr.orphaned, ...adr.duplicates];
      risks.push({
        area: 'adr',
        riskLevel,
        score,
        description: `${detailedAdrIssues.length} ADR sorunu: ${summaryText}`,
        recommendation: targetNames.length > 0
          ? `ADR_INDEX.md ve fiziksel ADR dosyalarini esitleyin (${targetNames.join(', ')})`
          : 'ADR katalogunu ve ADR_INDEX.md kayitlarini temizleyin',
      });
    }

    // Faz riski
    const phases = PhaseStatusValidator.validate();
    if (phases.inconsistencies.length > 0) {
      const score = Math.min(100, phases.inconsistencies.length * 10);
      const riskLevel = score > 50 ? 'critical' : score > 25 ? 'high' : 'medium';
      const phaseDetails = phases.inconsistencies.map((item: any) => {
        if (typeof item === 'string') return item;
        const phaseName = item?.phase || item?.id || item?.name || 'Faz';
        const reason = item?.reason || item?.detail || item?.description || item?.message || JSON.stringify(item);
        return `${phaseName}: ${reason}`;
      });
      risks.push({
        area: 'phase',
        riskLevel,
        score,
        description: `${phases.inconsistencies.length} faz tutarsizligi: ${phaseDetails.join(' | ')}`,
        recommendation: `Faz durum belgeleri ile uygulama/rapor durumunu esitleyin (${phaseDetails.join('; ')})`,
      });
    }

    // Dokuman riski
    const docs = DocumentationConsistencyChecker.check();
    if (docs.brokenReferences.length > 0) {
      const score = Math.min(100, docs.brokenReferences.length * 3);
      const riskLevel = score > 50 ? 'critical' : score > 25 ? 'high' : 'medium';
      const sampleRefs = docs.brokenReferences.slice(0, 5).join(' | ');
      const extraCount = docs.brokenReferences.length > 5 ? ` (+${docs.brokenReferences.length - 5} baglanti daha)` : '';
      risks.push({
        area: 'doc',
        riskLevel,
        score,
        description: `${docs.brokenReferences.length} kirik referans: ${sampleRefs}${extraCount}`,
        recommendation: `Kirik hedef dosyalari olusturun veya baglantilari guncel yola cevirin (${sampleRefs}${extraCount})`,
      });
    }

    const totalRiskScore = risks.reduce((sum, r) => sum + r.score, 0);
    const status = totalRiskScore > 50 ? 'critical' : totalRiskScore > 20 ? 'warning' : 'ok';

    return {
      timestamp: new Date().toISOString(),
      risks,
      totalRiskScore,
      status,
    };
  }
}