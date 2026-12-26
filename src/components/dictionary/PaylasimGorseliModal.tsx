'use client';

import React, { useState, useEffect } from 'react';
import { X, Share2, Download, Copy, Square, Smartphone } from 'lucide-react';
import {
  olusturPaylasimGorseli,
  indirBlob,
  cleanHtml,
  resolveVerifiedShareUrl,
  stripInvalidYearLabels,
  type PaylasimGorseliOptions,
} from '@/lib/paylasimGorseli';
import { Share } from '@capacitor/share';
import { Capacitor } from '@capacitor/core';
import { toast } from 'sonner';

interface PaylasimGorseliModalProps {
  isOpen: boolean;
  onClose: () => void;
  kelime: PaylasimGorseliOptions;
}

export default function PaylasimGorseliModal({
  isOpen,
  onClose,
  kelime,
}: PaylasimGorseliModalProps) {
  const [boyut, setBoyut] = useState<'kare' | 'story'>('kare');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [shareLoading, setShareLoading] = useState(false);
  const [indirLoading, setIndirLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // Önizleme oluştur
  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setLoading(true);

    olusturPaylasimGorseli({ ...kelime, boyut })
      .then((blob) => {
        if (cancelled) return;
        const url = URL.createObjectURL(blob);
        setPreviewUrl((old) => {
          if (old) URL.revokeObjectURL(old);
          return url;
        });
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Görsel oluşturma hatası:', err);
        toast.error('Görsel oluşturulamadı');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, boyut, kelime]);

  useEffect(() => {
    if (!isOpen && previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  }, [isOpen, previewUrl]);

  if (!isOpen) return null;

  const shareUrl = resolveVerifiedShareUrl({ id: kelime.id, url: kelime.url });
  const shareText = [
    `${cleanHtml(kelime.kelime)}${kelime.lehce ? ` (${cleanHtml(kelime.lehce)})` : ''}`,
    cleanHtml(kelime.anlam),
    shareUrl || 'https://acikmektep.com',
  ]
    .filter(Boolean)
    .join(' — ');

  // ═══════════════════════════════════════════════════════════
  // 1. PAYLAŞ (Capacitor Share - Android/iOS + Web Share API)
  // ═══════════════════════════════════════════════════════════
  const handlePaylas = async () => {
    setShareLoading(true);
    try {
      const blob = await olusturPaylasimGorseli({ ...kelime, boyut });
      const dosyaAdi = `cerkesce-sozluk-${cleanHtml(kelime.kelime).replace(/\s+/g, '-')}-${boyut}.png`;

      // ═══ ANDROID / iOS: Capacitor Share ═══
      if (Capacitor.isNativePlatform()) {
        const base64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        const base64Data = base64.split(',')[1];

        const { Filesystem, Directory } = await import('@capacitor/filesystem');
        const sonuc = await Filesystem.writeFile({
          path: dosyaAdi,
          data: base64Data,
          directory: Directory.Cache,
          recursive: true,
        });

        await Share.share({
          title: kelime.baslik || 'Çerkesçe Sözlük',
          text: shareText,
          url: sonuc.uri,
          dialogTitle: 'Paylaş',
        });

        return;
      }

      // ═══ WEB: Web Share API ═══
      if (
        typeof navigator === 'undefined' ||
        !navigator.share ||
        !navigator.canShare
      ) {
        toast.error('Paylaşım desteklenmiyor');
        return;
      }

      const file = new File([blob], dosyaAdi, { type: 'image/png' });

      if (!navigator.canShare({ files: [file] })) {
        toast.error('Dosya paylaşımı desteklenmiyor');
        return;
      }

      await navigator.share({
        files: [file],
        title: kelime.baslik || 'Çerkesçe Sözlük',
        text: shareText,
      });
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        console.error('Paylaşım hatası:', err);
        toast.error('Paylaşım başarısız');
      }
    } finally {
      setShareLoading(false);
    }
  };

  // ═══════════════════════════════════════════════════════════
  // 2. İNDİR (Filesystem — Android/iOS + <a download> — Web)
  // ═══════════════════════════════════════════════════════════
  const handleIndir = async () => {
    setIndirLoading(true);
    try {
      const blob = await olusturPaylasimGorseli({ ...kelime, boyut });
      const dosyaAdi = `gunun-kelimesi-${kelime.kelime}-${boyut}.png`;
      await indirBlob(blob, dosyaAdi);

      if (Capacitor.isNativePlatform()) {
        toast.success('Görsel indirildi: Documents/ klasörü');
      } else {
        toast.success('Görsel indirildi');
      }
    } catch (err) {
      console.error('İndirme hatası:', err);
      toast.error('İndirme başarısız');
    } finally {
      setIndirLoading(false);
    }
  };

  // ═══════════════════════════════════════════════════════════
  // 3. METNİ KOPYALA
  // ═══════════════════════════════════════════════════════════
  const handleMetniKopyala = async () => {
    const ornekLines =
      kelime.ornekCiftleri && kelime.ornekCiftleri.length > 0
        ? kelime.ornekCiftleri.map(
            (o) =>
              `  • ${cleanHtml(o.metin)}${o.ceviri ? ` — ${cleanHtml(o.ceviri)}` : ''}${o.kaynak ? ` (${stripInvalidYearLabels(cleanHtml(o.kaynak))})` : ''}`,
          )
        : (kelime.ornekler || []).map((o) => `  • ${cleanHtml(o)}`);
    const kaynakText = kelime.kaynak ? stripInvalidYearLabels(cleanHtml(kelime.kaynak)) : '';

    const metin = [
      'Çerkesçe Sözlük ve Dil Korpusu',
      '',
      `${cleanHtml(kelime.kelime)}${kelime.lehce ? ` (${cleanHtml(kelime.lehce)})` : ''}`,
      kelime.anlam ? `TR: ${cleanHtml(kelime.anlam)}` : '',
      ornekLines.length > 0 ? `\nÖrnekler:\n${ornekLines.join('\n')}` : '',
      kaynakText ? `Kaynak: ${kaynakText}` : '',
      '',
      shareUrl || 'https://acikmektep.com',
    ]
      .filter((line) => line !== undefined)
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(metin);
        toast.success('Metin kopyalandı');
      } else {
        toast.error('Kopyalama desteklenmiyor');
      }
    } catch {
      toast.error('Kopyalama başarısız');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="paylasim-modal-title"
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md max-h-[92vh] overflow-y-auto bg-slate-900 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* BAŞLIK */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700 sticky top-0 z-10 bg-slate-900">
          <h2 id="paylasim-modal-title" className="text-base sm:text-lg font-bold text-white">
            Paylaşım Görseli
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* BOYUT SEÇİMİ */}
        <div className="flex gap-2 p-3 sm:p-4 border-b border-slate-700" role="group" aria-label="Görsel formatı">
          <button
            type="button"
            aria-pressed={boyut === 'kare'}
            onClick={() => setBoyut('kare')}
            className={`flex-1 min-h-[44px] flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
              boyut === 'kare'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Square size={14} aria-hidden="true" />
            Kare (1:1)
          </button>
          <button
            type="button"
            aria-pressed={boyut === 'story'}
            onClick={() => setBoyut('story')}
            className={`flex-1 min-h-[44px] flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
              boyut === 'story'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Smartphone size={14} aria-hidden="true" />
            Story (9:16)
          </button>
        </div>

        {/* ÖNİZLEME */}
        <div className="p-3 sm:p-4 bg-slate-950 flex items-center justify-center">
          <div
            className={`relative w-full max-h-[46vh] rounded-xl overflow-hidden bg-slate-800 flex items-center justify-center ${
              boyut === 'story' ? 'aspect-[9/16] max-w-[260px]' : 'aspect-square max-w-[360px]'
            }`}
          >
            {loading ? (
              <div className="text-slate-300 text-sm">Oluşturuluyor...</div>
            ) : previewUrl ? (
              <img
                src={previewUrl}
                alt={`Paylaşım görseli önizleme (${boyut === 'story' ? 'Story' : 'Kare'})`}
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="text-slate-400 text-sm">Önizleme yok</div>
            )}
          </div>
        </div>

        {/* BUTONLAR */}
        <div className="p-3 sm:p-4 space-y-2 border-t border-slate-700">
          <button
            type="button"
            onClick={handlePaylas}
            disabled={loading || shareLoading || !previewUrl}
            className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Share2 size={16} aria-hidden="true" />
            {shareLoading ? 'Paylaşılıyor...' : 'Paylaş'}
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleIndir}
              disabled={loading || indirLoading || !previewUrl}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Download size={16} aria-hidden="true" />
              {indirLoading ? 'İndiriliyor...' : 'İndir'}
            </button>

            <button
              type="button"
              onClick={handleMetniKopyala}
              disabled={loading}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-800 text-slate-200 text-sm font-semibold hover:bg-slate-700 disabled:opacity-50 transition-colors"
            >
              <Copy size={16} aria-hidden="true" />
              Metni Kopyala
            </button>
          </div>
        </div>

        {/* BİLGİ */}
        <div className="px-4 pb-4 text-center space-y-1">
          <p className="text-[11px] text-slate-400">
            <strong>Paylaş:</strong> WhatsApp, Telegram, Instagram · <strong>İndir:</strong> PNG olarak kaydeder
          </p>
          {shareUrl ? (
            <p className="text-[11px] text-indigo-300 truncate">
              QR hedefi: {shareUrl}
            </p>
          ) : (
            <p className="text-[11px] text-slate-400">
              Bu kayıt için doğrulanmış detay bağlantısı bulunmadığından QR kod eklenmedi.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

