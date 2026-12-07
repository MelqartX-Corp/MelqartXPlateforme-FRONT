import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services';
import { SiteLangService } from './site-lang.service';
import {
  SiteCapsComponent, SiteFinalComponent, SiteIndustriesBlockComponent,
  SiteNaviComponent, SiteOverviewComponent, SiteProcessComponent, SiteProdComponent, SiteWhyComponent,
} from './site-parts.component';

/** Page d'accueil : reprend toutes les sections de l'ancienne page, en résumé, avec des liens vers les pages détaillées. */
@Component({
  selector: 'app-site-accueil',
  standalone: true,
  imports: [RouterLink, SiteOverviewComponent, SiteCapsComponent, SiteWhyComponent, SiteProcessComponent,
    SiteProdComponent, SiteIndustriesBlockComponent, SiteNaviComponent, SiteFinalComponent],
  template: `
<section class="band">
  <div class="wrap mx-hero">
    <div>
      <p class="kick">{{ c().hero.badge }}</p>
      <h1>{{ c().hero.title }}</h1>
      <p class="sub grad">{{ c().hero.subhead }}</p>
      <p class="lead">{{ c().hero.subtitle }}</p>
      <div class="cta2">
        @if (auth.isLoggedIn()) {
          <a class="mx-btn go" routerLink="/dashboard">{{ c().hero.ctaSpace }}</a>
        } @else {
          <a class="mx-btn go" routerLink="/register">{{ c().hero.cta1 }}</a>
          <a class="mx-btn line" routerLink="/login">{{ c().hero.cta2 }}</a>
        }
        <a class="mx-btn line" routerLink="/expertise">{{ c().hero.ctaExplore }}</a>
      </div>
    </div>
    <figure class="shot">
      <img src="/assistant/melqartx-pcba-banner.jpg" [alt]="t.ui().photoAlt" width="1376" height="768">
    </figure>
  </div>
</section>
<mx-overview />
<mx-caps [link]="true" />
<mx-why />
<mx-process />
<mx-prod [link]="true" />
<mx-industries [tint]="true" />
<mx-navi [link]="true" />
<mx-final />
`,
})
export class SiteAccueilComponent {
  readonly t = inject(SiteLangService);
  readonly c = this.t.c;
  readonly auth = inject(AuthService);
}
