---
name: ts-wcag-accessibility-auditor
description: >-
  Audit TypeScript frontend code for WCAG accessibility violations, keyboard and focus traps,
  semantic HTML gaps, ARIA misuse, and contrast or media issues.
---

# ts-wcag-accessibility-auditor

Audit TypeScript frontend code for WCAG accessibility violations, keyboard and focus traps, semantic HTML gaps, ARIA misuse, and contrast or media issues.

## Summary

Provide concrete, line-anchored accessibility audits for TypeScript UI files with idiomatic fixes, calibrated to the user's framework and component scale.

## When to Use

- Auditing TypeScript components, hooks, modals, drawers, forms, tables, or custom widgets
- Checking ARIA attributes, roles, live regions, labels, and keyboard handlers (`onKeyDown`, tab order)
- Reviewing focus management, contrast/motion preferences, or media alt/caption handling
- Refactoring non-semantic `div`/`span` interactions into accessible elements

## Steps

1. Identify the UI framework, DOM environment, and styling setup from the shared code. Note missing context briefly and ask targeted follow-ups if needed.
2. Inspect only relevant WCAG and implementation areas:
   - Perceivable: missing alt text, decorative vs informative images, form labels, contrast cues, reduced motion (`prefers-reduced-motion`).
   - Operable: keyboard reachability, roving tabindex, escape/focus-trap behavior on dialogs, target size, no keyboard traps.
   - Understandable: explicit error messages, `aria-invalid` and `aria-describedby` linking, predictable state changes, `lang` attributes.
   - Robust: semantic HTML first, valid ARIA roles/states, dynamic `aria-live` announcements, TypeScript prop typing for accessibility attributes.
3. Pair every finding with a concrete fix in idiomatic TypeScript and keep abstractions proportional to the component.
4. Structure the audit clearly:
   - **Genel Degerlendirme**: Short summary of accessibility readiness and WCAG risk.
   - **Kritik Bulgular (Yuksek Oncelik)**: Blockers for keyboard, screen reader, or modal/form users.
   - **Iyilestirme Onerileri (Orta/Dusuk Oncelik)**: Polish, live regions, contrast/motion, and prop typing improvements.
   - **Refaktor Edilmis Kod**: Directly usable refactored TypeScript component code.
   - **Sonraki Adim (Opsiyonel)**: List missing files (`tsconfig.json`, CSS/theme tokens, test setup) needed for deeper verification.

## Gotchas

- Do not assume CSS contrast ratios without styles or tokens; mark visual contrast checks as unverified when styling is omitted.
- Avoid adding redundant ARIA roles on native semantic elements like `<button>`, `<nav>`, or `<main>`.
- Do not fabricate automated axe/Lighthouse scores or runtime test outputs.
