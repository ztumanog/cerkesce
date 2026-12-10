export interface ConceptStats {
  lexemeCount: number;
  rootCount: number;
  familyCount: number;
  exampleCount: number;
  synonymCount: number;
  explanationCoverage: number;
}
export interface RelatedRoot { id: string; label: string; }
export interface RelatedFamily { id: string; label: string; }
export interface ConceptLexemeSummary {
  id: string; lemma: string; pos?: string; rootId?: string; familyId?: string;
  dialects: string[]; hasExplanation: boolean; explanation?: string; example?: string;
}
export interface DialectDistributionItem {
  dialect: string; lexemeCount: number; variantCount: number; ratio: number;
}
export interface ConceptEtymologySummary {
  roots: RelatedRoot[]; families: RelatedFamily[]; notes?: string;
}
export interface ConceptExplorerDTO {
  conceptId: string; title: string; status: "active" | "fallback";
  stats: ConceptStats; roots: RelatedRoot[]; families: RelatedFamily[];
  lexemes: ConceptLexemeSummary[]; dialectDistribution: DialectDistributionItem[];
  synonyms: string[]; examples: string[]; etymology: ConceptEtymologySummary;
  relatedConcepts?: string[];
}
