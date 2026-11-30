import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { parseError } from '../../../../shared/infrastructure/api-error';
import { PeriodReport } from '../../../domain/model/reporting';
import { ReportingService } from '../../../infrastructure/reporting.service';
import { ErrorAlert } from '../../../../shared/presentation/components/error-alert/error-alert';
import { FechaPipe } from '../../../../shared/presentation/pipes/fecha.pipe';
import { SolesPipe } from '../../../../shared/presentation/pipes/soles.pipe';
import { firstDayOfMonthLima, todayLima } from '../../../../shared/presentation/utils/lima-date';
import { Icon } from '../../../../shared/presentation/components/icon/icon';

@Component({
  selector: 'app-reports',
  templateUrl: './report-summary.page.html',
  styleUrl: './report-summary.page.scss',
  imports: [FormsModule, ErrorAlert, SolesPipe, FechaPipe, Icon],
})
export class ReportSummaryPage implements OnInit {
  private readonly reportingApi = inject(ReportingService);
  from = firstDayOfMonthLima();
  to = todayLima();
  r = signal<PeriodReport | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.error.set(null);
    this.reportingApi.reportSummary(this.from, this.to).subscribe({
      next: (r) => this.r.set(r),
      error: (e) => this.error.set(parseError(e).message),
    });
  }
}
