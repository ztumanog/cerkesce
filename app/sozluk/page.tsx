import SozlukEkrani from '@/components/dictionary/SozlukEkrani';
import { getHomepageInitialData } from '@/lib/homepage/homepageData';

export default async function SozlukPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const initialData = getHomepageInitialData();
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const initialQuery = typeof rawQuery === 'string' ? rawQuery : undefined;
  return (
    <main className="flex-1">
      <SozlukEkrani initialData={initialData} initialQuery={initialQuery} />
    </main>
  );
}
