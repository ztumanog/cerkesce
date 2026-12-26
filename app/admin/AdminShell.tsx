'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Badge, Button, Flex, Heading, Text } from '@radix-ui/themes';
import CurationSidebar from './curation/CurationSidebar';

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [drawerOpen]);

  if (pathname === '/admin/giris') return <>{children}</>;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      {/* Slim sticky top bar with the admin menu trigger */}
      <div
        className="sticky top-0 z-30 flex items-center border-b px-4 py-2 backdrop-blur"
        style={{ backgroundColor: 'var(--color-panel)', borderColor: 'var(--gray-6)' }}
      >
        <Button
          onClick={() => setDrawerOpen(true)}
          aria-label="Yönetim menüsünü aç"
          aria-expanded={drawerOpen}
          variant="outline"
          color="gray"
          size="2"
        >
          <Menu aria-hidden="true" className="h-4 w-4" />
          <Text size="2" weight="medium">Yönetim</Text>
        </Button>
      </div>

      {/* Slide-over navigation drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-labelledby="admin-menu-title">
          <button
            type="button"
            aria-label="Yönetim menüsünü kapat"
            className="absolute inset-0 cursor-default border-0 bg-slate-950/40 p-0 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            className="relative z-10 flex h-full w-80 max-w-[90vw] flex-col border-r shadow-2xl"
            style={{ backgroundColor: 'var(--color-panel)', borderColor: 'var(--gray-6)' }}
          >
            <Flex
              align="center"
              justify="between"
              p="4"
              className="shrink-0 border-b"
              style={{ borderColor: 'var(--gray-6)' }}
            >
              <Flex align="center" gap="3" className="min-w-0">
                <Badge
                  color="indigo"
                  variant="solid"
                  size="2"
                  style={{ width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: 12 }}
                >
                  Ç
                </Badge>
                <div className="min-w-0">
                  <Heading id="admin-menu-title" size="3">Yönetim</Heading>
                  <Text as="p" size="1" color="gray" mt="1">Çerkesce Sözlük</Text>
                </div>
              </Flex>
              <Button
                onClick={() => setDrawerOpen(false)}
                aria-label="Yönetim menüsünü kapat"
                variant="ghost"
                color="gray"
                size="2"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </Button>
            </Flex>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <CurationSidebar />
            </div>
          </aside>
        </div>
      )}

      {/* Main content (overflow-x-clip keeps position:sticky working cleanly) */}
      <div className="min-w-0 flex-1 overflow-x-clip flex flex-col">
        {children}
      </div>
    </div>
  );
}
