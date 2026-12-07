import { Injectable, computed, signal } from '@angular/core';
import { CONTENT, Lang } from './site-content';
import { UI } from './site-data';

/** Langue du site vitrine (FR par défaut), mémorisée dans le navigateur. */
@Injectable({ providedIn: 'root' })
export class SiteLangService {
  readonly lang = signal<Lang>(this.load());
  readonly c = computed(() => CONTENT[this.lang()]);
  readonly ui = computed(() => UI[this.lang()]);

  toggle(): void {
    const next: Lang = this.lang() === 'fr' ? 'en' : 'fr';
    this.lang.set(next);
    try { localStorage.setItem('mx-site-lang', next); } catch { /* stockage indisponible */ }
    document.documentElement.lang = next;
  }

  private load(): Lang {
    try { return localStorage.getItem('mx-site-lang') === 'en' ? 'en' : 'fr'; } catch { return 'fr'; }
  }
}
