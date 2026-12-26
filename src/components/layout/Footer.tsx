/**
 * File: src/components/layout/Footer.tsx
 * Generated: 2026-09-24
 * Layer: UI
 * Note: SVG ikonlar (lucide-react bagimliligi yok).
 */

'use client';

import React from 'react';

export interface FooterProps {
  onKaynaklarAc?: () => void;
}

// --- SVG Ikonlar ---

const BookOpenIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export const Footer: React.FC<FooterProps> = ({ onKaynaklarAc }) => {
  return (
    <footer className="bg-[#f4f1ea] text-slate-800 border-t border-stone-200 dark:bg-slate-950 dark:text-slate-100 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-10 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sutun 1: Marka */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="text-emerald-700 dark:text-emerald-400" aria-hidden="true">
                <BookOpenIcon />
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Çerkesçe Sözlük ve Dil Korpusu
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Açık kaynak, çok dilli Çerkesçe sözlük ve dilbilimsel araştırma platformu.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
              <a
                href="https://acikkitap.com.tr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-800 dark:text-emerald-400 hover:underline transition-colors"
              >
                Açık Mektep
              </a>
              <span aria-hidden="true" className="text-stone-400 dark:text-slate-600">•</span>
              <a
                href="https://creativecommons.org/licenses/by-sa/4.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-800 dark:hover:text-emerald-400 hover:underline transition-colors"
              >
                CC BY-SA 4.0
              </a>
            </div>
          </div>

          {/* Sutun 2: Hakkinda */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">
              Hakkında
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={onKaynaklarAc}
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors focus:outline-none focus-visible:underline"
                >
                  Kaynaklar
                </button>
              </li>
              <li>
                <a
                  href="/privacy-policy.html"
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <ShieldIcon />
                  <span>Gizlilik Politikası</span>
                </a>
              </li>
              <li>
                <a
                  href="/cerkesce-sozluk-v1.0.apk"
                  download
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <DownloadIcon />
                  <span>APK İndir (Android)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Sutun 3: Iletisim */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">
              İletişim
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:acikmektep@gmail.com"
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors"
                >
                  acikmektep@gmail.com
                </a>
              </li>
              <li className="flex gap-3 pt-1">
                <a
                  href="https://www.facebook.com/acikmektep"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-slate-600 dark:text-slate-400 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors"
                >
                  <FacebookIcon />
                </a>
                <a
                  href="https://www.instagram.com/acikmektep"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-slate-600 dark:text-slate-400 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://github.com/ztumanog/cerkesce"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-slate-600 dark:text-slate-400 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors"
                >
                  <GithubIcon />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Ayirici Cizgi */}
        <div className="border-t border-stone-200 dark:border-slate-800 pt-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <p className="font-semibold text-slate-800 dark:text-slate-200">
              © 2026 Çerkesçe Sözlük ve Dil Korpusu
            </p>
            <p>
              Proje Sahibi ve Tasarım: <span className="font-medium text-slate-800 dark:text-slate-200">Zeki Tuman</span>
            </p>
            <p>
              Geliştirme ve Katkı: <span className="font-medium text-slate-800 dark:text-slate-200">Yusuf Tuman</span>
            </p>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-center md:justify-end gap-2 text-[11px] text-slate-500 dark:text-slate-500">
            <span className="inline-flex items-center gap-1">
              Made with
              <HeartIcon />
              by Açık Mektep
            </span>
            <span aria-hidden="true">•</span>
            <span>v1.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;