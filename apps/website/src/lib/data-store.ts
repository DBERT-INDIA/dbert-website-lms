import fs from 'fs';
import path from 'path';

/**
 * Resolve DBERT's shared operational data directory from both apps/website
 * and the Next standalone runtime. Production website and LMS services must
 * read and write the same /var/www/dbert-website-lms/data ledgers.
 */
export function getDbertDataDir(create = false): string {
  const configured = process.env.DBERT_DATA_DIR?.trim();
  const candidates = [
    configured ? path.resolve(configured) : '',
    '/var/www/dbert-website-lms/data',
    path.resolve(process.cwd(), '..', '..', 'data'),
    path.resolve(process.cwd(), 'data'),
  ].filter(Boolean);
  const selected = candidates.find((candidate) => fs.existsSync(candidate)) || candidates[0];
  if (create && !fs.existsSync(selected)) fs.mkdirSync(selected, { recursive: true });
  return selected;
}

export function getDbertDataPath(filename: string, create = false): string {
  if (!filename || path.basename(filename) !== filename || filename.includes('..')) {
    throw new Error('Invalid DBERT data filename.');
  }
  return path.join(getDbertDataDir(create), filename);
}

export function readDbertJsonArray<T>(filePath: string): T[] {
  if (!fs.existsSync(filePath)) return [];
  const parsed: unknown = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  if (!Array.isArray(parsed)) throw new Error(`DBERT data ledger is not an array: ${path.basename(filePath)}`);
  return parsed as T[];
}
