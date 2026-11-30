import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { parseError } from '../../../../shared/infrastructure/api-error';
import { Badge } from '../../../../shared/presentation/components/badge/badge';
import { EmptyState } from '../../../../shared/presentation/components/empty-state/empty-state';
import { ErrorAlert } from '../../../../shared/presentation/components/error-alert/error-alert';
import { Icon } from '../../../../shared/presentation/components/icon/icon';
import { FechaPipe } from '../../../../shared/presentation/pipes/fecha.pipe';
import { PctPipe } from '../../../../shared/presentation/pipes/pct.pipe';
import { SolesPipe } from '../../../../shared/presentation/pipes/soles.pipe';
import { daysFromToday, todayLongLima } from '../../../../shared/presentation/utils/lima-date';
import { Dashboard } from '../../../domain/model/reporting';
import { ReportingService } from '../../../infrastructure/reporting.service';

/** Panel principal: cifras de hoy, próximos vencimientos, accesos rápidos y alertas (GET /dashboard). */
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.scss',
  imports: [RouterLink, EmptyState, ErrorAlert, Icon, Badge, SolesPipe, PctPipe, FechaPipe],
})
export class DashboardPage implements OnInit {
  private readonly reportingApi = inject(ReportingService);
  readonly today = todayLongLima();
  d = signal<Dashboard | null>(null);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.reportingApi.dashboard().subscribe({
      next: (d) => this.d.set(d),
      error: (e) => this.error.set(parseError(e).message),
    });
  }

  /** Vence hoy o mañana → "Próxima"; si no, "Pendiente". */
  isSoon(date: string): boolean {
    return daysFromToday(date) <= 1;
  }
}
