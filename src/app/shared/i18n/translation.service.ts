import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';
import { SupportedLanguage, TRANSLATIONS } from './translations';

const LANG_STORAGE_KEY = 'lang';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private readonly document = inject(DOCUMENT);
  readonly currentLang = signal<SupportedLanguage>(this.readInitialLanguage());

  constructor() {
    this.applyDocumentDirection(this.currentLang());
  }

  setLanguage(lang: SupportedLanguage): void {
    this.currentLang.set(lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors in restricted environments
    }
    this.applyDocumentDirection(lang);
  }

  translate(key: string): string {
    const lang = this.currentLang();
    return TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key] ?? key;
  }

  private readInitialLanguage(): SupportedLanguage {
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === 'ar' || stored === 'en') {
        return stored;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  }

  private applyDocumentDirection(lang: SupportedLanguage): void {
    const htmlElement = this.document.documentElement;
    if (htmlElement) {
      htmlElement.lang = lang;
      htmlElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
  }
}
