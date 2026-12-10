/**
 * İkincil rota: /concepts/[conceptId] → /kavram/[conceptId]
 * Kanonik kavram rotası Türkçe terminolojidir (/kavram). Bkz. TASK-004, REV-3.
 */
import { redirect } from 'next/navigation';

interface PageProps {
  params: Promise<{ conceptId: string }>;
}

export default async function ConceptsRedirectPage({ params }: PageProps) {
  const { conceptId } = await params;
  redirect(`/kavram/${encodeURIComponent(decodeURIComponent(conceptId).trim())}`);
}
