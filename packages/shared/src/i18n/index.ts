import { esMX } from './es-MX';

export type Locale = 'es-MX' | 'pt-BR' | 'es-ES';

const dictionaries: Record<Locale, typeof esMX> = {
  'es-MX': esMX,
  // Placeholders — fill in when expanding to BR/ES
  'pt-BR': esMX,
  'es-ES': esMX,
};

let currentLocale: Locale = 'es-MX';

export const i18n = {
  setLocale(locale: Locale) {
    currentLocale = locale;
  },
  getLocale(): Locale {
    return currentLocale;
  },
  dict(): typeof esMX {
    return dictionaries[currentLocale];
  },
};

type Path<T> = T extends object
  ? { [K in keyof T]: K extends string ? `${K}` | `${K}.${Path<T[K]>}` : never }[keyof T]
  : never;

type DictPath = Path<typeof esMX>;

export function t(key: DictPath, vars?: Record<string, string | number>): string {
  const segments = key.split('.');
  let cursor: unknown = i18n.dict();
  for (const seg of segments) {
    if (cursor && typeof cursor === 'object' && seg in (cursor as Record<string, unknown>)) {
      cursor = (cursor as Record<string, unknown>)[seg];
    } else {
      return key;
    }
  }
  let str = typeof cursor === 'string' ? cursor : key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    }
  }
  return str;
}
