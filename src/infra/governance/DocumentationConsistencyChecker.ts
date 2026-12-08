import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export interface BrokenReferenceDetail {
  sourceDoc: string;
  target: string;
  reason: string;
}

export interface DocConsistencyResult {
  totalDocs: number;
  brokenReferences: string[];
  brokenDetails: BrokenReferenceDetail[];
  missingFiles: string[];
  status: 'ok' | 'warning' | 'error';
  timestamp: string;
}

export class DocumentationConsistencyChecker {
  private static docsDir = path.resolve('./docs');
  private static excludeDirs = ['archive', '_arsiv', 'node_modules'];

  private static resolveTargetPath(docPath: string, rawTarget: string): { resolvedPath: string | null; error?: string } {
    const cleanedTarget = rawTarget.trim().replace(/^<|>$/g, '');

    if (cleanedTarget.startsWith('file://')) {
      try {
        return { resolvedPath: fileURLToPath(cleanedTarget) };
      } catch {
        return { resolvedPath: null, error: 'gecersiz file:// URI' };
      }
    }

    const withoutHashOrQuery = cleanedTarget.split('#')[0].split('?')[0];
    if (!withoutHashOrQuery) {
      return { resolvedPath: null };
    }

    return { resolvedPath: path.resolve(path.dirname(docPath), withoutHashOrQuery) };
  }

  static check(): DocConsistencyResult {
    const docs = this.getAllDocs();
    const brokenReferences: string[] = [];
    const brokenDetails: BrokenReferenceDetail[] = [];
    const missingFiles: string[] = [];

    for (const doc of docs) {
      const relDoc = path.relative(this.docsDir, doc);
      const content = fs.readFileSync(doc, 'utf-8');
      const links = content.match(/\[[^\]]+\]\(([^)]+)\)/g) || [];
      for (const link of links) {
        const match = link.match(/\]\(([^)]+)\)/);
        if (!match) continue;
        const target = match[1].trim();
        if (/^https?:\/\//i.test(target) || target.startsWith('#')) continue;

        const { resolvedPath, error } = this.resolveTargetPath(doc, target);
        if (error) {
          const reason = error;
          brokenDetails.push({ sourceDoc: relDoc, target, reason });
          brokenReferences.push(`${relDoc} -> ${target} (${reason})`);
          continue;
        }

        if (resolvedPath && !fs.existsSync(resolvedPath)) {
          const reason = 'hedef dosya veya dizin bulunamadi';
          brokenDetails.push({ sourceDoc: relDoc, target, reason });
          brokenReferences.push(`${relDoc} -> ${target} (${reason})`);
        }
      }
    }

    const status = brokenReferences.length === 0
      ? 'ok'
      : brokenReferences.length > 10 ? 'error' : 'warning';

    return {
      totalDocs: docs.length,
      brokenReferences,
      brokenDetails,
      missingFiles,
      status,
      timestamp: new Date().toISOString(),
    };
  }

  private static getAllDocs(): string[] {
    if (!fs.existsSync(this.docsDir)) return [];
    const result: string[] = [];
    const walk = (dir: string) => {
      for (const item of fs.readdirSync(dir)) {
        const full = path.join(dir, item);
        if (fs.statSync(full).isDirectory()) {
          if (this.excludeDirs.includes(item)) continue;
          walk(full);
        } else if (item.endsWith('.md')) {
          result.push(full);
        }
      }
    };
    walk(this.docsDir);
    return result;
  }
}