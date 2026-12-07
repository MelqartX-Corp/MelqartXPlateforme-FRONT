import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services';
import { ICONS, INDUSTRY_ICONS, SITE_CONTACT } from './site-data';
import { SiteLangService } from './site-lang.service';

/** Blocs réutilisés par les pages du site vitrine. Textes : site-content.ts. */

@Component({
  selector: 'mx-icon', standalone: true,
  template: `<svg [attr.width]="size" [attr.height]="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path [attr.d]="d"/></svg>`,
})
export class SiteIconComponent {
  @Input() name = 'chip';
  @Input() size = 26;
  get d(): string { return ICONS[this.name] ?? ICONS['chip']; }
}

@Component({
  selector: 'mx-title', standalone: true, imports: [RouterLink],
  template: `
<section class="band ptitle">
  <div class="wrap">
    <p class="crumb"><a routerLink="/">{{ t.c().nav.home }}</a> / {{ crumb }}</p>
    <h1>{{ title }}</h1>
    @if (lead) { <p class="lead">{{ lead }}</p> }
  </div>
</section>`,
})
export class SiteTitleComponent {
  readonly t = inject(SiteLangService);
  @Input({ required: true }) crumb = '';
  @Input({ required: true }) title = '';
  @Input() lead = '';
}

@Component({
  selector: 'mx-overview', standalone: true,
  template: `
<section class="band">
  <div class="wrap two">
    <div><p class="kick">{{ c().overview.kicker }}</p><h2>{{ c().overview.title }}</h2></div>
    <p class="lead">{{ c().overview.body }}</p>
  </div>
</section>`,
})
export class SiteOverviewComponent { readonly c = inject(SiteLangService).c; }

@Component({
  selector: 'mx-caps', standalone: true, imports: [RouterLink, SiteIconComponent],
  template: `
<section class="band tint">
  <div class="wrap">
    <div class="head"><div><p class="kick">{{ c().cap.kicker }}</p><h2>{{ c().cap.title }}</h2></div>
      @if (link) { <a class="more" routerLink="/expertise">{{ t.ui().more }}</a> }</div>
    <div class="caps">
      @for (cap of c().cap.items; track cap.iconId) {
        <div class="cap"><span class="ic"><mx-icon [name]="cap.iconId" /></span><h3>{{ cap.title }}</h3><p>{{ cap.desc }}</p></div>
      }
    </div>
  </div>
</section>`,
})
export class SiteCapsComponent {
  readonly t = inject(SiteLangService);
  readonly c = this.t.c;
  @Input() link = false;
}

@Component({
  selector: 'mx-why', standalone: true,
  template: `
<section class="band why">
  <div class="wrap two">
    <div><p class="kick">{{ c().why.kicker }}</p><h2>{{ c().why.title }}</h2></div>
    <p class="lead">{{ c().why.body }}</p>
  </div>
</section>`,
})
export class SiteWhyComponent { readonly c = inject(SiteLangService).c; }

@Component({
  selector: 'mx-process', standalone: true,
  template: `
<section class="band">
  <div class="wrap">
    <p class="kick">{{ c().proc.kicker }}</p><h2>{{ c().proc.title }}</h2>
    <ol class="track">
      @for (s of c().proc.steps; track s; let i = $index) {
        <li><span class="n">{{ i + 1 }}</span><b>{{ s }}</b></li>
      }
    </ol>
  </div>
</section>`,
})
export class SiteProcessComponent { readonly c = inject(SiteLangService).c; }

@Component({
  selector: 'mx-prod', standalone: true, imports: [RouterLink],
  template: `
<section class="band prod">
  <div class="wrap two mid">
    <div>
      <p class="kick">{{ c().prod.kicker }}</p><h2>{{ c().prod.title }}</h2>
      <p class="lead">{{ c().prod.body }}</p>
      @if (link) { <a class="more" routerLink="/fabrication">{{ t.ui().more }}</a> }
    </div>
    <figure class="photo"><img src="/assistant/melqartx-pcba-banner.jpg" [alt]="t.ui().photoAlt" loading="lazy"></figure>
  </div>
</section>`,
})
export class SiteProdComponent {
  readonly t = inject(SiteLangService);
  readonly c = this.t.c;
  @Input() link = false;
}

@Component({
  selector: 'mx-industries', standalone: true, imports: [SiteIconComponent],
  template: `
<section class="band" [class.tint]="tint">
  <div class="wrap">
    @if (heading) { <p class="kick">{{ c().ind.kicker }}</p><h2>{{ c().ind.title }}</h2> }
    <ul class="inds">
      @for (name of names(); track name; let i = $index) {
        <li><span class="ic"><mx-icon [name]="icons[i] || 'chip'" /></span>{{ name }}</li>
      }
    </ul>
  </div>
</section>`,
})
export class SiteIndustriesBlockComponent {
  readonly c = inject(SiteLangService).c;
  readonly icons = INDUSTRY_ICONS;
  @Input() heading = true;
  @Input() tint = false;
  names(): string[] { return this.c().ind.list.split('·').map(s => s.trim()).filter(Boolean); }
}

@Component({
  selector: 'mx-navi', standalone: true, imports: [RouterLink],
  template: `
<section class="band">
  <div class="wrap navi">
    <div>
      <p class="kick">{{ c().navi.kicker }}</p><h2>{{ c().navi.title }}</h2>
      <p class="lead">{{ c().navi.body }}</p>
      @if (link) { <a class="more" routerLink="/produits">{{ t.ui().discover }}</a> }
    </div>
    <svg class="route" viewBox="0 0 400 260" role="img" aria-label="NaviTrack">
      <rect x="0" y="0" width="400" height="260" rx="16" fill="#eaf5ee"/>
      <g stroke="#d3e8da" stroke-width="1">
        @for (x of grid; track x) { <line [attr.x1]="x" y1="0" [attr.x2]="x" y2="260"/> }
        @for (y of grid; track y) { <line x1="0" [attr.y1]="y" x2="400" [attr.y2]="y"/> }
      </g>
      <path d="M40 210 C 90 200, 100 140, 160 140 S 230 70, 290 90 S 340 60, 360 50" fill="none" stroke="#0a6e3c" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 12"/>
      <path d="M40 210 C 90 200, 100 140, 160 140 S 230 70, 290 90" fill="none" stroke="#0a6e3c" stroke-width="5" stroke-linecap="round"/>
      <circle cx="40" cy="210" r="8" fill="#fff" stroke="#0a6e3c" stroke-width="4"/>
      <g transform="translate(290 90)"><circle r="20" fill="#0a6e3c" opacity=".15"/><circle r="9" fill="#b8642a" stroke="#fff" stroke-width="3"/></g>
      <g transform="translate(250 170)"><rect x="0" y="0" width="120" height="62" rx="10" fill="#fff" stroke="#d3e8da"/>
        <rect x="12" y="14" width="40" height="34" rx="5" fill="#0b0f0e"/><rect x="18" y="20" width="28" height="16" rx="2" fill="#1fa35a"/>
        <rect x="62" y="18" width="46" height="7" rx="3.5" fill="#0a6e3c"/><rect x="62" y="32" width="34" height="7" rx="3.5" fill="#d3e8da"/></g>
    </svg>
  </div>
</section>`,
})
export class SiteNaviComponent {
  readonly t = inject(SiteLangService);
  readonly c = this.t.c;
  readonly grid = [40, 80, 120, 160, 200, 240, 280, 320, 360];
  @Input() link = false;
}

@Component({
  selector: 'mx-final', standalone: true, imports: [RouterLink],
  template: `
<section class="band final">
  <div class="wrap">
    <div><h2>{{ c().final.title }}</h2><p>{{ c().final.body }}</p></div>
    <div class="cta2">
      @if (auth.isLoggedIn()) {
        <a class="mx-btn white" routerLink="/dashboard">{{ c().space }}</a>
      } @else {
        <a class="mx-btn white" routerLink="/register">{{ c().hero.cta2 }}</a>
        <a class="mx-btn ghost" routerLink="/login">{{ c().signin }}</a>
      }
    </div>
  </div>
</section>`,
})
export class SiteFinalComponent {
  readonly c = inject(SiteLangService).c;
  readonly auth = inject(AuthService);
}

@Component({
  selector: 'mx-contact-card', standalone: true, imports: [RouterLink],
  template: `
<div class="panel">
  <h2>{{ c().contact.infoTitle }}</h2>
  <p class="soft">{{ c().contact.commit }}</p>
  <dl>
    <dt>{{ c().contact.labels.phone }}</dt><dd><a [href]="k.phoneHref">{{ k.phone }}</a></dd>
    <dt>{{ c().contact.labels.email }}</dt><dd><a [href]="'mailto:' + k.email">{{ k.email }}</a></dd>
    <dt>{{ c().contact.labels.address }}</dt><dd>{{ k.address }}</dd>
  </dl>
  @if (cta) { <a class="mx-btn go" routerLink="/contact">{{ c().contact.cta }}</a> }
</div>`,
})
export class SiteContactCardComponent {
  readonly c = inject(SiteLangService).c;
  readonly k = SITE_CONTACT;
  @Input() cta = true;
}
