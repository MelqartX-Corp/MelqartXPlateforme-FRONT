import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SITE_CONTACT } from './site-data';
import { SiteLangService } from './site-lang.service';
import {
  SiteCapsComponent, SiteContactCardComponent, SiteFinalComponent, SiteIndustriesBlockComponent, SiteNaviComponent,
  SiteOverviewComponent, SiteProcessComponent, SiteProdComponent, SiteTitleComponent, SiteWhyComponent,
} from './site-parts.component';

/** Pages intérieures du site vitrine. Textes : site-content.ts (repris de l'ancienne page). */

@Component({
  selector: 'app-site-about', standalone: true,
  imports: [SiteTitleComponent, SiteOverviewComponent, SiteWhyComponent, SiteContactCardComponent, SiteFinalComponent],
  template: `
<mx-title [crumb]="t.ui().pages.about" [title]="t.ui().pages.about" [lead]="t.ui().leads.about" />
<mx-overview />
<mx-why />
<section class="band"><div class="wrap two mid">
  <div><p class="kick">{{ t.c().contact.kicker }}</p><h2>{{ t.c().contact.title }}</h2><p class="lead">{{ t.c().contact.subtitle }}</p></div>
  <mx-contact-card />
</div></section>
<mx-final />`,
})
export class SiteAboutComponent { readonly t = inject(SiteLangService); }

@Component({
  selector: 'app-site-expertise', standalone: true,
  imports: [SiteTitleComponent, SiteCapsComponent, SiteWhyComponent, SiteProcessComponent, SiteFinalComponent],
  template: `
<mx-title [crumb]="t.ui().pages.expertise" [title]="t.c().cap.title" [lead]="t.ui().leads.expertise" />
<mx-caps />
<mx-process />
<mx-why />
<mx-final />`,
})
export class SiteExpertiseComponent { readonly t = inject(SiteLangService); }

@Component({
  selector: 'app-site-fabrication', standalone: true,
  imports: [SiteTitleComponent, SiteProdComponent, SiteProcessComponent, SiteIndustriesBlockComponent, SiteFinalComponent],
  template: `
<mx-title [crumb]="t.ui().pages.manufacturing" [title]="t.c().prod.title" [lead]="t.ui().leads.manufacturing" />
<mx-prod />
<mx-process />
<mx-industries [tint]="true" />
<mx-final />`,
})
export class SiteFabricationComponent { readonly t = inject(SiteLangService); }

@Component({
  selector: 'app-site-industries', standalone: true,
  imports: [SiteTitleComponent, SiteIndustriesBlockComponent, SiteNaviComponent, SiteFinalComponent],
  template: `
<mx-title [crumb]="t.ui().pages.industries" [title]="t.c().ind.title" [lead]="t.c().ind.kicker" />
<mx-industries [heading]="false" />
<mx-navi [link]="true" />
<mx-final />`,
})
export class SiteIndustriesComponent { readonly t = inject(SiteLangService); }

@Component({
  selector: 'app-site-produits', standalone: true,
  imports: [SiteTitleComponent, SiteNaviComponent, SiteFinalComponent],
  template: `
<mx-title [crumb]="t.ui().pages.products" [title]="t.c().navi.kicker" [lead]="t.ui().leads.products" />
<mx-navi />
<mx-final />`,
})
export class SiteProduitsComponent { readonly t = inject(SiteLangService); }

@Component({
  selector: 'app-site-ressources', standalone: true,
  imports: [SiteTitleComponent, SiteFinalComponent],
  template: `
<mx-title [crumb]="t.ui().pages.resources" [title]="t.c().res.title" [lead]="t.c().res.body" />
<section class="band" style="padding-top:0">
  <div class="wrap">
    <h2>{{ t.c().res.catTitle }}</h2>
    <ul class="tags">@for (cat of t.c().res.cats; track cat) { <li>{{ cat }}</li> }</ul>
    <!-- Articles "Bientôt disponible" masqués jusqu'à leur publication (liste conservée dans site-content.ts : res.articles) -->
  </div>
</section>
<mx-final />`,
})
export class SiteRessourcesComponent { readonly t = inject(SiteLangService); }

@Component({
  selector: 'app-site-contact', standalone: true,
  imports: [FormsModule, SiteTitleComponent, SiteContactCardComponent],
  template: `
<mx-title [crumb]="t.ui().pages.contact" [title]="t.c().contact.title" [lead]="t.c().contact.subtitle" />
<section class="band" style="padding-top:0">
  <div class="wrap two">
    <form class="panel cform" (ngSubmit)="send()">
      <h2>{{ t.ui().contactForm }}</h2>
      <label class="f" for="mx-cn">{{ t.ui().name }}<input type="text" id="mx-cn" name="name" [(ngModel)]="name" autocomplete="name"></label>
      <label class="f" for="mx-ce">{{ t.ui().email }}<input type="email" id="mx-ce" name="email" [(ngModel)]="email" autocomplete="email"></label>
      <label class="f" for="mx-cm">{{ t.ui().message }}<textarea id="mx-cm" name="message" [(ngModel)]="message" [placeholder]="t.ui().messageHint"></textarea></label>
      <button class="mx-btn go" type="submit">{{ t.ui().send }}</button>
      <p class="soft" style="margin:0;font-size:13px">{{ t.ui().sendHint }}</p>
    </form>
    <mx-contact-card [cta]="false" />
  </div>
</section>
<section class="band tint" id="faq">
  <div class="wrap">
    <p class="kick">{{ t.c().faq.kicker }}</p><h2>{{ t.c().faq.title }}</h2>
    <div class="faq">
      @for (item of t.c().faq.items; track item.q; let i = $index) {
        <details [open]="i === 0"><summary>{{ item.q }}</summary><p>{{ item.a }}</p></details>
      }
    </div>
  </div>
</section>`,
})
export class SiteContactComponent {
  readonly t = inject(SiteLangService);
  name = '';
  email = '';
  message = '';

  send(): void {
    const subject = encodeURIComponent('MelqartX : ' + (this.name || 'contact'));
    const body = encodeURIComponent(this.message + '\n\n' + this.name + '\n' + this.email);
    window.location.href = 'mailto:' + SITE_CONTACT.email + '?subject=' + subject + '&body=' + body;
  }
}
