import { afterEach, expect } from 'vitest';
import { cleanup } from '@testing-library/react';
import { axe, type AxeCore } from 'vitest-axe';
import * as matchers from 'vitest-axe/matchers';

expect.extend(matchers);

declare module 'vitest' {
  interface Assertion<T = any> extends matchers.AxeMatchers {}
  interface AsymmetricMatchersContaining extends matchers.AxeMatchers {}
}

afterEach(() => {
  cleanup();
});

if (typeof window !== 'undefined' && typeof window.matchMedia !== 'function') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

if (typeof Element !== 'undefined' && typeof Element.prototype.scrollIntoView !== 'function') {
  Element.prototype.scrollIntoView = () => {};
}

if (typeof HTMLCanvasElement !== 'undefined') {
  HTMLCanvasElement.prototype.getContext = () => null;
}

if (typeof window !== 'undefined' && (!window.localStorage || typeof window.localStorage.clear !== 'function')) {
  const store = new Map<string, string>();
  const mockStorage: Storage = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
  Object.defineProperty(window, 'localStorage', { value: mockStorage, configurable: true });
  Object.defineProperty(globalThis, 'localStorage', { value: mockStorage, configurable: true });
}

/**
 * jsdom tam CSS layout/renk hesaplaması yapmadığı için `color-contrast`
 * burada kapatılır; kesin WCAG 2.1 luminance/kontrast doğrulaması
 * `contrastTokens.a11y.test.ts` içinde doğrudan tokenlar üzerinde çalışır.
 */
export async function runAxe(
  container: Element,
  options?: AxeCore.RunOptions
) {
  return axe(container, {
    ...options,
    rules: {
      'color-contrast': { enabled: false },
      ...(options?.rules ?? {}),
    },
  });
}
