import { en, type Locale } from './en.ts';
import { nl } from './nl.ts';
import { ru } from './ru.ts';
import { uk } from './uk.ts';

export type { Locale };

export const localeList: Locale[] = [en, uk, ru, nl];

export function localeFor(path: string): Locale {
  return localeList.find((locale) => locale.path !== '/' && path.startsWith(locale.path)) ?? en;
}
