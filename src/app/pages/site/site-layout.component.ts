import { Component, DestroyRef, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../services';
import { SITE_CONTACT } from './site-data';
import { SiteLangService } from './site-lang.service';

/** Cadre du site vitrine : en-tête, page, pied de page. N'est pas utilisé par la plateforme. */
@Component({
  selector: 'app-site-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styleUrls: ['./site.css'],
  encapsulation: ViewEncapsulation.None,
  template: `
<div class="mx-site" [attr.lang]="t.lang()">
  <div class="mx-bg" aria-hidden="true"><span class="mx-orb a"></span><span class="mx-orb b"></span></div>
  <header class="hdr" [class.open]="menuOpen()">
    <div class="bar">
      <a class="logo" routerLink="/" aria-label="MelqartX" (click)="menuOpen.set(false)">
        <img src="/site/melqartx-logo-clair.svg" alt="MelqartX" width="241" height="36">
      </a>
      <nav class="nav" id="mx-nav" (click)="menuOpen.set(false)">
        @for (l of links(); track l.path) {
          <a [routerLink]="l.path" routerLinkActive="on">{{ l.label }}</a>
        }
        @if (auth.isLoggedIn()) {
          <a class="login-m" routerLink="/dashboard">{{ c().space }}</a>
        } @else {
          <a class="login-m" routerLink="/login">{{ c().signin }}</a>
        }
      </nav>
      <div class="acts">
        <button type="button" class="lang" (click)="t.toggle()" [attr.aria-label]="t.lang() === 'fr' ? 'English' : 'Français'">{{ t.lang() === 'fr' ? 'EN' : 'FR' }}</button>
        @if (auth.isLoggedIn()) {
          <a class="login" routerLink="/dashboard">{{ c().space }}</a>
        } @else {
          <a class="login" routerLink="/login">{{ c().signin }}</a>
        }
        <a class="mx-btn go" [routerLink]="auth.isLoggedIn() ? '/client/projets/new' : '/register'">{{ c().contact.quote }}</a>
      </div>
      <button class="burger" type="button" [attr.aria-expanded]="menuOpen()" aria-controls="mx-nav"
              [attr.aria-label]="menuOpen() ? ui().menuClose : ui().menuOpen" (click)="menuOpen.set(!menuOpen())">
        {{ menuOpen() ? '✕' : '☰' }}
      </button>
    </div>
  </header>

  <main><router-outlet /></main>

  <footer class="ftr band">
    <div class="wrap">
      <div>
        <img src="/site/melqartx-logo-clair.svg" alt="MelqartX" width="214" height="32">
        <p class="tag">{{ c().footer.tagline }}</p>
      </div>
      <div><h3>{{ c().footer.links }}</h3><ul>
        @for (l of links(); track l.path) { <li><a [routerLink]="l.path">{{ l.label }}</a></li> }
      </ul></div>
      <div><h3>{{ c().footer.space }}</h3><ul>
        @if (auth.isLoggedIn()) {
          <li><a routerLink="/dashboard">{{ c().space }}</a></li>
        } @else {
          <li><a routerLink="/login">{{ c().signin }}</a></li>
          <li><a routerLink="/register">{{ c().signup }}</a></li>
        }
        <li><a routerLink="/contact" fragment="faq">FAQ</a></li>
        <li><a routerLink="/confidentialite">{{ c().footer.legal }}</a></li>
      </ul></div>
      <div><h3>{{ c().contact.kicker }}</h3><ul>
        <li><a [href]="contact.phoneHref">{{ contact.phone }}</a></li>
        <li><a [href]="'mailto:' + contact.email">{{ contact.email }}</a></li>
        <li>{{ contact.address }}</li>
      </ul></div>
      <p class="copy">© {{ year }} MelqartX. {{ c().footer.rights }}</p>
    </div>
  </footer>
</div>
`,
})
export class SiteLayoutComponent {
  readonly t = inject(SiteLangService);
  readonly auth = inject(AuthService);
  readonly c = this.t.c;
  readonly ui = this.t.ui;
  readonly contact = SITE_CONTACT;
  readonly year = new Date().getFullYear();
  readonly menuOpen = signal(false);
  readonly links = computed(() => {
    const p = this.ui().pages;
    return [
      { path: '/qui-sommes-nous', label: p.about },
      { path: '/expertise', label: p.expertise },
      { path: '/fabrication', label: p.manufacturing },
      { path: '/industries', label: p.industries },
      { path: '/produits', label: p.products },
      { path: '/ressources', label: p.resources },
      { path: '/contact', label: p.contact },
    ];
  });

  /** Défilement propre au site (haut de page ou ancre), sans changer la config globale. */
  constructor() {
    const router = inject(Router);
    const scroller = inject(ViewportScroller);
    scroller.setOffset([0, 80]);
    router.events.pipe(filter(e => e instanceof NavigationEnd), takeUntilDestroyed(inject(DestroyRef))).subscribe(() => {
      const frag = router.parseUrl(router.url).fragment;
      setTimeout(() => (frag ? scroller.scrollToAnchor(frag) : scroller.scrollToPosition([0, 0])));
    });
  }
}
