import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Payment, PaymentKind } from '../../../domain/model/billing';
import { BillingService } from '../../../infrastructure/billing.service';
import { parseError } from '../../../../shared/infrastructure/api-error';
import { ErrorAlert } from '../../../../shared/presentation/components/error-alert/error-alert';
import { Pager } from '../../../../shared/presentation/components/pager/pager';
import { Page } from '../../../../shared/domain/model/page';
import { FechaPipe } from '../../../../shared/presentation/pipes/fecha.pipe';
import { LabelPipe } from '../../../../shared/presentation/pipes/label.pipe';
import { SolesPipe } from '../../../../shared/presentation/pipes/soles.pipe';

@Component({
  selector: 'app-payments-list',
  templateUrl: './payment-list.page.html',
  styleUrl: './payment-list.page.scss',
  imports: [FormsModule, RouterLink, Pager, ErrorAlert, SolesPipe, LabelPipe, FechaPipe],
})
export class PaymentListPage implements OnInit {
  private readonly billingApi = inject(BillingService);
  kind: PaymentKind | '' = '';
  from = '';
  to = '';
  customerId: number | null = null;
  data = signal<Page<Payment> | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.load(1);
  }

  load(page: number): void {
    if (this.from && this.to && this.to < this.from) {
      this.error.set('La fecha final debe ser igual o posterior a la inicial.');
      this.data.set(null);
      return;
    }
    this.loading.set(true);
    this.error.set(null);
    this.billingApi.listPayments({ page, size: 20, kind: this.kind, from: this.from, to: this.to, customer_id: this.customerId }).subscribe({
      next: (d) => {
        this.loading.set(false);
        this.data.set(d);
      },
      error: (e) => {
        this.loading.set(false);
        this.error.set(parseError(e).message);
      },
    });
  }
}
