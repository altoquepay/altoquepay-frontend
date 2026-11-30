import { Component, inject, input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Statement } from '../../../domain/model/billing';
import { BillingService } from '../../../infrastructure/billing.service';
import { parseError } from '../../../../shared/infrastructure/api-error';
import { Badge } from '../../../../shared/presentation/components/badge/badge';
import { ErrorAlert } from '../../../../shared/presentation/components/error-alert/error-alert';
import { FechaPipe } from '../../../../shared/presentation/pipes/fecha.pipe';
import { LabelPipe } from '../../../../shared/presentation/pipes/label.pipe';
import { MesPipe } from '../../../../shared/presentation/pipes/mes.pipe';
import { SolesPipe } from '../../../../shared/presentation/pipes/soles.pipe';
import { downloadBlob } from '../../../../shared/presentation/utils/download';

/** Estado de cuenta mensual de una cuenta (con mora hasta hoy) y su PDF. */
@Component({
  selector: 'app-statement',
  templateUrl: './statement.page.html',
  styleUrl: './statement.page.scss',
  imports: [RouterLink, Badge, ErrorAlert, SolesPipe, LabelPipe, FechaPipe, MesPipe],
})
export class StatementPage implements OnInit {
  private readonly billingApi = inject(BillingService);
  id = input.required<string>();
  year = input.required<string>();
  month = input.required<string>();
  s = signal<Statement | null>(null);
  error = signal<string | null>(null);
  downloading = signal(false);

  ngOnInit(): void {
    this.billingApi.getStatement(Number(this.id()), Number(this.year()), Number(this.month())).subscribe({
      next: (s) => this.s.set(s),
      error: (e) => this.error.set(parseError(e).message),
    });
  }

  pdf(): void {
    this.downloading.set(true);
    const [y, m] = [Number(this.year()), Number(this.month())];
    this.billingApi.getStatementPdf(Number(this.id()), y, m).subscribe({
      next: (b) => {
        this.downloading.set(false);
        downloadBlob(b, `estado-de-cuenta-${this.id()}-${y}-${String(m).padStart(2, '0')}.pdf`);
      },
      error: (e) => {
        this.downloading.set(false);
        this.error.set(parseError(e).message);
      },
    });
  }
}
