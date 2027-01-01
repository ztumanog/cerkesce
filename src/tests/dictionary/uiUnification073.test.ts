import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';
import {
  applyNativeElementValue,
  deleteTextAtRange,
  insertTextAtRange,
} from '@/lib/smartKeyboardUtils';

const ROOT = process.cwd();

function readSrc(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf-8');
}

describe('AG-DICT-UI-UNIFICATION-073 — İmleç koruma, ortak tasarım ve erişilebilirlik', () => {
  it('1) insertTextAtRange ve deleteTextAtRange baş, orta, seçim ve sonda doğru çalışır', () => {
    // Ortaya Kiril digraf ekleme
    expect(insertTextAtRange('псыр', 'кӀ', 2, 2)).toEqual({ value: 'пскӀыр', cursor: 4 });
    // Başa ekleme
    expect(insertTextAtRange('унэ', 'си', 0, 0)).toEqual({ value: 'сиунэ', cursor: 2 });
    // Seçili aralığı değiştirme
    expect(insertTextAtRange('щӀалэм', 'гъ', 0, 2)).toEqual({ value: 'гъалэм', cursor: 2 });
    // Sonda ekleme
    expect(insertTextAtRange('мафэ', 'шъ', 4, 4)).toEqual({ value: 'мафэшъ', cursor: 6 });

    // Backspace: ortadan silme, seçili silme, başta no-op
    expect(deleteTextAtRange('сиунэ', 2, 2)).toEqual({ value: 'сунэ', cursor: 1, changed: true });
    expect(deleteTextAtRange('сиунэ', 0, 2)).toEqual({ value: 'унэ', cursor: 0, changed: true });
    expect(deleteTextAtRange('сиунэ', 0, 0)).toEqual({ value: 'сиунэ', cursor: 0, changed: false });
  });

  it('2) applyNativeElementValue hem <input> hem <textarea> öğesinde değeri ve imleci korur', () => {
    const dom = new JSDOM('<!doctype html><html><body><input id="i" /><textarea id="t"></textarea></body></html>');
    const win = dom.window;
    const input = win.document.getElementById('i') as HTMLInputElement;
    const textarea = win.document.getElementById('t') as HTMLTextAreaElement;

    let inputEvents = 0;
    let textareaEvents = 0;
    input.addEventListener('input', () => {
      inputEvents += 1;
    });
    textarea.addEventListener('input', () => {
      textareaEvents += 1;
    });

    input.value = 'псыр';
    input.setSelectionRange(2, 2);
    const ins = insertTextAtRange(input.value, 'кӀ', 2, 2);
    applyNativeElementValue(input, ins.value, ins.cursor);
    expect(input.value).toBe('пскӀыр');
    expect(input.selectionStart).toBe(4);
    expect(input.selectionEnd).toBe(4);
    expect(inputEvents).toBe(1);

    textarea.value = 'Тэ тыкӏуэщт';
    textarea.setSelectionRange(3, 3);
    const tins = insertTextAtRange(textarea.value, 'щӀ', 3, 3);
    applyNativeElementValue(textarea, tins.value, tins.cursor);
    expect(textarea.value).toBe('Тэ щӀтыкӏуэщт');
    expect(textarea.selectionStart).toBe(5);
    expect(textarea.selectionEnd).toBe(5);
    expect(textareaEvents).toBe(1);
  });

  it('3) Üç sayfa ortak kabuk, satır-içi SmartKeyboard ve ScriptConverterBar kullanır', () => {
    const sozluk = readSrc('src/components/dictionary/SozlukEkrani.tsx');
    const searchBox = readSrc('src/components/dictionary/SearchBox.tsx');
    const morphology = readSrc('app/sozluk/morphology/page.tsx');
    const converter = readSrc('src/components/dictionary/DialectConverter.tsx');
    const shell = readSrc('src/components/dictionary/SozlukWorkspaceShell.tsx');
    const header = readSrc('src/components/layout/UnifiedHeader.tsx');
    const klavye = readSrc('src/components/features/AkilliKlavye.tsx');
    const unifiedField = readSrc('src/components/dictionary/UnifiedSearchField.tsx');

    // Ortak kabuk: üç sayfa aynı kabuğu kullanır; tek menü global UnifiedHeader'dadır
    // (kabuk içinde ikinci bir menü tekrarlanmaz, sadece başlık + Yardım bulunur).
    expect(sozluk).toContain('<SozlukWorkspaceShell');
    expect(morphology).toContain('<SozlukWorkspaceShell');
    expect(converter).toContain('<SozlukWorkspaceShell');
    expect(shell).toContain('RadixHelpDialog');
    expect(shell).not.toContain('Sözlük araçları');
    expect(shell).not.toContain('href="/sozluk');
    expect(shell).not.toContain('MOBILE_MORE_NAV');
    expect(header).toContain("href=\"/sozluk/morphology\"");
    expect(header).toContain("href=\"/sozluk/converter\"");
    expect(header).toContain("pathname?.startsWith('/admin')");

    // Sabit koyu tema kilidi kaldırıldı (Morfoloji)
    expect(morphology).not.toContain('bg-[#070b14]');

    // Ortak SmartKeyboard & ScriptConverterBar bağlantıları
    expect(searchBox).toContain('SmartKeyboard');
    expect(searchBox).toContain('ScriptConverterBar');
    expect(searchBox).toContain('aria-expanded={klavyeAcik}');
    expect(searchBox).toContain('aria-controls="sozluk-smart-keyboard"');

    expect(morphology).toContain('UnifiedSearchField');
    expect(morphology).toContain('aria-controls="morphology-verb-smart-keyboard"');
    expect(morphology).toContain('useState(false)');

    expect(converter).toContain('SmartKeyboard');
    expect(converter).toContain('ScriptConverterBar');
    expect(converter).toContain('useState(false)'); // Başlangıçta kapalı (açılır/kapanır)
    expect(converter).toContain('aria-expanded={klavyeAcik}');
    expect(converter).toContain('aria-controls="converter-smart-keyboard"');

    // Mobil taşma koruması & blur önleme
    expect(klavye).toContain('overflow-x-hidden');
    expect(klavye).toContain('onMouseDown={keepFocus}');
    expect(klavye).toContain('applyNativeElementValue');
    expect(shell).toContain('overflow-x-hidden');
    expect(unifiedField).toContain('aria-expanded={isOpen}');
  });
});
