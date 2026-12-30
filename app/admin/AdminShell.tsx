'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Badge, Button, Flex, Heading, Text } from '@radix-ui/themes';
import CurationSidebar from './curation/CurationSidebar';
import { useDialogFocusTrap } from '@/hooks/useDialogFocusTrap';

const ADMIN_LOGIN_PATH = '/admin/giris';

interface AdminShellProps {
  children: ReactNode;
}

function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';

    return () => {
      body.style.overflow = previousOverflow;
    };
  }, [locked]);
}

export default function AdminShell({ children }: AdminShellProps) {
  const pathname = usePathname();
  const [drawerState, setDrawerState] = useState<{ open: boolean; pathname: string }>({
    open: false,
    pathname,
  });

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);

  const drawerOpen = drawerState.open && drawerState.pathname === pathname;
  useBodyScrollLock(drawerOpen);

  const closeDrawer = useCallback(() => {
    setDrawerState({ open: false, pathname });
  }, [pathname]);

  useDialogFocusTrap({
    open: drawerOpen,
    containerRef: drawerRef,
    initialFocusRef: closeButtonRef,
    onClose: closeDrawer,
  });

  if (pathname === ADMIN_LOGIN_PATH) {
    return <>{children}</>;
  }

  const openDrawer = () => setDrawerState({ open: true, pathname });

  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-bg)] text-[var(--ds-text)]">
      <header
        className="sticky top-0 z-30 flex items-center border-b px-4 py-2 backdrop-blur"
        style={{ backgroundColor: 'var(--color-panel)', borderColor: 'var(--gray-6)' }}
      >
        <Button
          ref={triggerRef}
          onClick={openDrawer}
          aria-label="Yönetim menüsünü aç"
          aria-expanded={drawerOpen}
          aria-controls="admin-navigation-drawer"
          variant="outline"
          color="gray"
          size="2"
        >
          <Menu aria-hidden="true" className="h-4 w-4" />
          <Text size="2" weight="medium">Yönetim</Text>
        </Button>
      </header>

      {drawerOpen && (
        <div
          id="admin-navigation-drawer"
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-menu-title"
        >
          <button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0 cursor-default border-0 bg-slate-950/40 p-0 backdrop-blur-sm"
            onClick={closeDrawer}
          />
          <aside
            ref={drawerRef}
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
                ref={closeButtonRef}
                onClick={closeDrawer}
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

      <div className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        {children}
      </div>
    </div>
  );
}