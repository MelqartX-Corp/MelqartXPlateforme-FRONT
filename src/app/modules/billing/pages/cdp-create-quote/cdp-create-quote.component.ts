import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BillingService } from '../../services/billing.service';
import { ServiceCatalog, CreateQuoteRequest, QUOTE_CURRENCIES } from '../../models/billing.models';
import { ProjetService } from '../../../projet/services/projet.service';

/** Une ligne en cours de saisie. Les prix vides suivent le catalogue. */
interface LigneDevis {
  serviceId: string;
  quantity: number;
  description: string;
  unitPrice: number | null;
  taxRate: number | null;
}

@Component({
  selector: 'app-cdp-create-quote',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cdp-create-quote.component.html'
})
export class CdpCreateQuoteComponent implements OnInit {
  private billingSvc = inject(BillingService);
  private projetSvc = inject(ProjetService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  readonly currencies = QUOTE_CURRENCIES;
  /** Les prix du catalogue sont tenus dans cette devise. */
  readonly baseCurrency = 'TND';

  projectId = '';
  projectName = '';
  userId = '';
  loading = true;
  submitting = false;
  successToast = '';
  errorMessage = '';

  services: ServiceCatalog[] = [];

  currency = 'TND';
  exchangeRate: number | null = null;
  depositPercent = 50;
  validityDays = 30;
  lignes: LigneDevis[] = [this.nouvelleLigne()];

  ngOnInit() {
    this.projectId = this.route.snapshot.paramMap.get('projectId') || '';
    this.userId = this.route.snapshot.queryParamMap.get('userId') || '';
    this.projectName = this.route.snapshot.queryParamMap.get('projectName') || '';

    if (!this.projectName && this.projectId) {
      this.projetSvc.getProjet(this.projectId).subscribe({
        next: (p) => { if (p?.nom) this.projectName = p.nom; }
      });
    }

    this.billingSvc.getServices().subscribe({
      next: (data) => {
        this.services = data.filter(s => s.active !== false);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Impossible de charger le catalogue des prestations.';
      }
    });
  }

  // ── Lignes ──

  private nouvelleLigne(): LigneDevis {
    return { serviceId: '', quantity: 1, description: '', unitPrice: null, taxRate: null };
  }

  ajouterLigne() { this.lignes.push(this.nouvelleLigne()); }

  supprimerLigne(i: number) {
    if (this.lignes.length > 1) this.lignes.splice(i, 1);
  }

  service(l: LigneDevis): ServiceCatalog | undefined {
    return this.services.find(s => s.id === l.serviceId);
  }

  /** Changer de prestation remet le prix et la TVA sur ceux du catalogue. */
  onServiceChange(l: LigneDevis) {
    l.unitPrice = null;
    l.taxRate = null;
  }

  // ── Devise ──

  get isForeign(): boolean { return this.currency !== this.baseCurrency; }

  get rateOk(): boolean {
    return !this.isForeign || (this.exchangeRate != null && this.exchangeRate > 0);
  }

  onCurrencyChange() {
    if (!this.isForeign) this.exchangeRate = null;
  }

  /** Prix du catalogue (en TND), converti dans la devise du devis. */
  catalogPrice(l: LigneDevis): number | null {
    const tnd = this.service(l)?.currentPrice?.unitPrice;
    if (tnd == null) return null;
    if (!this.isForeign) return tnd;
    if (!this.rateOk) return null;
    return this.round3(tnd / (this.exchangeRate as number));
  }

  catalogTax(l: LigneDevis): number {
    return this.service(l)?.currentPrice?.taxRate ?? 19;
  }

  effectivePrice(l: LigneDevis): number {
    return l.unitPrice != null && (l.unitPrice as any) !== '' ? +l.unitPrice : (this.catalogPrice(l) ?? 0);
  }

  effectiveTax(l: LigneDevis): number {
    return l.taxRate != null && (l.taxRate as any) !== '' ? +l.taxRate : this.catalogTax(l);
  }

  // ── Montants (aperçu ; le serveur refait le calcul) ──

  lineHt(l: LigneDevis): number { return this.round3((+l.quantity || 0) * this.effectivePrice(l)); }
  lineTax(l: LigneDevis): number { return this.round3(this.lineHt(l) * this.effectiveTax(l) / 100); }

  get subtotalHt(): number { return this.round3(this.lignes.reduce((t, l) => t + this.lineHt(l), 0)); }
  get taxAmount(): number { return this.round3(this.lignes.reduce((t, l) => t + this.lineTax(l), 0)); }
  get totalTtc(): number { return this.round3(this.subtotalHt + this.taxAmount); }
  get tranche1(): number { return this.round3(this.totalTtc * (this.depositPercent || 0) / 100); }
  get tranche2(): number { return this.round3(this.totalTtc - this.tranche1); }
  /** Équivalent en TND, pour se repérer quand le devis est en devise. */
  get totalTtcBase(): number | null {
    return this.isForeign && this.rateOk ? this.round3(this.totalTtc * (this.exchangeRate as number)) : null;
  }

  get canSubmit(): boolean {
    return !this.submitting
      && this.rateOk
      && this.lignes.length > 0
      && this.lignes.every(l => !!l.serviceId && +l.quantity > 0)
      && this.depositPercent >= 0 && this.depositPercent <= 100
      && this.validityDays >= 1
      && this.totalTtc > 0;
  }

  private round3(n: number): number { return Math.round(n * 1000) / 1000; }

  submitAndSendQuote() {
    if (!this.canSubmit) return;
    this.submitting = true;
    this.errorMessage = '';

    const req: CreateQuoteRequest = {
      projectId: this.projectId,
      projectName: this.projectName,
      userId: this.userId,
      currency: this.currency,
      exchangeRate: this.isForeign ? (this.exchangeRate as number) : undefined,
      depositPercent: this.depositPercent,
      validityDays: this.validityDays,
      lines: this.lignes.map(l => ({
        serviceId: l.serviceId,
        quantity: +l.quantity,
        description: l.description?.trim() || undefined,
        unitPrice: l.unitPrice != null && (l.unitPrice as any) !== '' ? +l.unitPrice : null,
        taxRate: l.taxRate != null && (l.taxRate as any) !== '' ? +l.taxRate : null,
      })),
    };

    this.billingSvc.createQuote(req).subscribe({
      next: (created) => {
        this.billingSvc.sendQuote(created.id).subscribe({
          next: () => {
            this.submitting = false;
            this.successToast = 'Devis ' + created.quoteNumber + ' créé et transmis au client.';
            setTimeout(() => this.router.navigate(['/validator/quotes']), 1500);
          },
          error: (err) => {
            this.submitting = false;
            this.errorMessage = 'Devis créé en brouillon, mais erreur lors de la transmission : ' + (err.error?.message || 'Erreur');
            setTimeout(() => this.router.navigate(['/validator/quotes']), 2000);
          }
        });
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage = err.error?.message || 'Impossible de créer le devis';
      }
    });
  }

  cancel() {
    this.router.navigate(['/validator/quotes']);
  }
}
