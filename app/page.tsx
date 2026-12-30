import type { ReactElement } from 'react';
import SozlukEkrani from '@/components/dictionary/SozlukEkrani';
import { getHomepageInitialData } from '@/lib/homepage/homepageData';

type HomepageInitialData = Awaited<ReturnType<typeof getHomepageInitialData>>;

export default async function HomePage(): Promise<ReactElement> {
  const initialData: HomepageInitialData = await getHomepageInitialData();

  return (
    <div className="flex-1">
      <SozlukEkrani initialData={initialData} />
    </div>
  );
}