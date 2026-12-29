/**
 * File: src/components/layout/Footer.tsx
 * Layer: UI
 * Note: AG-DICT-RADIX-DESIGN-SYSTEM-081R — Ortak koyu footer (`--ds-footer-*`).
 * SVG ikonlar (lucide-react bagimliligi yok).
 */

'use client';

import React from 'react';
import Link from 'next/link';

export interface FooterProps {
  onKaynaklarAc?: () => void;
}

const BookOpenIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export const Footer: React.FC<FooterProps> = ({ onKaynaklarAc }) => {
  return (
    <footer className="bg-[var(--ds-footer-bg)] text-[var(--ds-footer-text)] border-t border-[var(--ds-footer-border)]">
      <div className="max-w-[var(--ds-max-w)] mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sütun 1: Proje */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="text-emerald-400" aria-hidden="true">
                <BookOpenIcon />
              </span>
              <h3 className="text-base font-bold text-[var(--ds-footer-text)]">
                Çerkesçe Sözlük ve Dil Korpusu
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[var(--ds-footer-muted)] leading-relaxed">
              Açık kaynak, çok dilli Çerkesçe sözlük ve dilbilimsel araştırma platformu.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--ds-footer-muted)]">
              <a
                href="https://acikkitap.com.tr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-300 hover:text-emerald-200 hover:underline transition-colors"
              >
                Açık Mektep
              </a>
              <span aria-hidden="true" className="opacity-50">•</span>
              <a
                href="https://creativecommons.org/licenses/by-sa/4.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ds-footer-text)] hover:underline transition-colors"
              >
                CC BY-SA 4.0
              </a>
            </div>
          </div>

          {/* Sütun 2: Sözlük Araçları */}
          <div>
            <h4 className="text-xs font-bold text-[var(--ds-footer-text)] mb-3 uppercase tracking-wider">
              Sözlük Araçları
            </h4>
            <ul className="space-y-2 text-sm text-[var(--ds-footer-muted)]">
              <li>
                <Link href="/sozluk" className="hover:text-[var(--ds-footer-text)] transition-colors">
                  Sözlük Arama
                </Link>
              </li>
              <li>
                <Link href="/sozluk/morphology" className="hover:text-[var(--ds-footer-text)] transition-colors">
                  Morfoloji &amp; Sentaks
                </Link>
              </li>
              <li>
                <Link href="/sozluk/converter" className="hover:text-[var(--ds-footer-text)] transition-colors">
                  Lehçe Dönüştürücü
                </Link>
              </li>
              <li>
                <Link href="/sozluk/alfabe" className="hover:text-[var(--ds-footer-text)] transition-colors">
                  Alfabe &amp; Sesletim
                </Link>
              </li>
            </ul>
          </div>

          {/* Sütun 3: Hakkında ve İletişim */}
          <div>
            <h4 className="text-xs font-bold text-[var(--ds-footer-text)] mb-3 uppercase tracking-wider">
              Hakkında ve İletişim
            </h4>
            <ul className="space-y-2 text-sm text-[var(--ds-footer-muted)]">
              <li>
                {onKaynaklarAc ? (
                  <button
                    type="button"
                    onClick={onKaynaklarAc}
                    className="hover:text-[var(--ds-footer-text)] transition-colors focus:outline-none focus-visible:underline"
                  >
                    Kaynaklar
                  </button>
                ) : (
                  <Link
                    href="/kaynaklar"
                    className="hover:text-[var(--ds-footer-text)] transition-colors focus:outline-none focus-visible:underline"
                  >
                    Kaynaklar
                  </Link>
                )}
              </li>
              <li>
                <a
                  href="/privacy-policy.html"
                  className="hover:text-[var(--ds-footer-text)] transition-colors inline-flex items-center gap-1.5"
                >
                  <ShieldIcon />
                  <span>Gizlilik Politikası</span>
                </a>
              </li>
              <li>
                <a
                  href="https://play.google.com/store/apps/details?id=org.cerkesce.sozluk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--ds-footer-text)] transition-colors inline-flex items-center gap-1.5"
                >
                  <DownloadIcon />
                  <span>Google Play (Android)</span>
                </a>
              </li>
              <li className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:acikmektep@gmail.com"
                  className="hover:text-[var(--ds-footer-text)] transition-colors"
                >
                  acikmektep@gmail.com
                </a>
                <a
                  href="https://github.com/ztumanog/cerkesce"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Deposu"
                  className="inline-flex items-center gap-1 hover:text-[var(--ds-footer-text)] transition-colors"
                >
                  <GithubIcon />
                  <span className="text-xs">GitHub</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Alt Künye: Masaüstünde yatay, mobilde alt alta */}
        <div className="border-t border-[var(--ds-footer-border)] pt-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs text-[var(--ds-footer-muted)]">
            <p className="font-semibold text-[var(--ds-footer-text)]">
              © 2026 Çerkesçe Sözlük ve Dil Korpusu
            </p>
            <p>
              Proje Sahibi ve Tasarım:{' '}
              <span className="font-medium text-[var(--ds-footer-text)]">Zeki Tuman</span>
            </p>
            <p>
              Geliştirme ve Katkı:{' '}
              <span className="font-medium text-[var(--ds-footer-text)]">Yusuf Tuman</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
