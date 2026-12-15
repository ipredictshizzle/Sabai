// Merges every dictionary part. Each part file: export default { es: {...}, th: {...}, ... }.
import type { Lang } from '..';

type Part = Partial<Record<Lang, Record<string, string>>>;
const parts = import.meta.glob<{ default: Part }>('./*.ts', { eager: true });

export const DICTS: Partial<Record<Lang, Record<string, string>>> = {};
for (const [path, mod] of Object.entries(parts)) {
  if (path.endsWith('/index.ts')) continue;
  for (const [lang, table] of Object.entries(mod.default ?? {})) {
    DICTS[lang as Lang] = { ...DICTS[lang as Lang], ...table };
  }
}
