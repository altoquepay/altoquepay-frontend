import { HttpErrorResponse } from '@angular/common/http';
import { lateTeaProblem, teaProblem } from '../../../../shared/presentation/validators/rates';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { parseError } from '../../../../shared/infrastructure/api-error';
import { AccessCodeCard } from '../../components/access-code-card/access-code-card';
import { OpenAccount, OpenedAccount, PersonLookup } from '../../../domain/model/customer';
import { CustomersService } from '../../../infrastructure/customers.service';
import { ErrorAlert } from '../../../../shared/presentation/components/error-alert/error-alert';
import { isValidPhone, PHONE_PATTERN, phoneProblem } from '../../../../shared/presentation/validators/phone';
import { Store } from '../../../../stores/domain/model/store';
import { StoresService } from '../../../../stores/infrastructure/stores.service';

/** Alta de cliente: lookup por DNI → abrir cuenta → mostrar código de acceso. */
@Component({
  selector: 'app-customer-new',
  templateUrl: './customer-new.page.html',
  styleUrl: './customer-new.page.scss',
  imports: [FormsModule, RouterLink, ErrorAlert, AccessCodeCard],
})
export class CustomerNewPage implements OnInit {
  private readonly customersApi = inject(CustomersService);
  private readonly storesApi = inject(StoresService);
  dni = '';
  store = signal<Store | null>(null);
  person = signal<PersonLookup | null>(null);
  lookupDone = signal(false);
  looking = signal(false);
  saving = signal(false);
  error = signal<string | null>(null);
  opened = signal<OpenedAccount | null>(null);
  m = this.empty();
  readonly phonePattern = PHONE_PATTERN;
  readonly phoneProblem = phoneProblem;

  ngOnInit(): void {
    this.storesApi.getProfile().subscribe({ next: (s) => this.store.set(s), error: () => {} });
  }

  validDni(): boolean {
    return /^\d{8}$/.test(this.dni.trim());
  }

  lookup(): void {
    this.looking.set(true);
    this.lookupDone.set(false);
    this.error.set(null);
    this.customersApi.lookupPerson(this.dni.trim()).subscribe({
      next: (p) => {
        this.person.set(p);
        this.looking.set(false);
        this.lookupDone.set(true);
      },
      error: (e: unknown) => {
        this.looking.set(false);
        if (e instanceof HttpErrorResponse && e.status === 404) {
          this.person.set(null);
          this.lookupDone.set(true);
        } else {
          this.error.set(parseError(e).message);
        }
      },
    });
  }

  submit(): void {
    if (!isValidPhone(this.m.phone)) {
      this.error.set(phoneProblem(this.m.phone));
      return;
    }
    if (this.m.cutoff_day && this.m.payment_day && this.m.payment_day <= this.m.cutoff_day) {
      this.error.set('El día de pago debe ser posterior al día de corte.');
      return;
    }
    const teaErr = teaProblem(this.m.tea);
    if (teaErr) {
      this.error.set(teaErr);
      return;
    }
    if (this.m.max_weeks && (this.m.max_weeks < 1 || this.m.max_weeks > 20)) {
      this.error.set('Las semanas máximas deben estar entre 1 y 20.');
      return;
    }
    // Lo que se deja vacío toma el valor de la bodega, así que se compara con lo que quedará.
    const lateProblem = lateTeaProblem(
      this.m.tea || this.store()?.default_tea,
      this.m.late_tea || this.store()?.default_late_tea,
    );
    if (lateProblem) {
      this.error.set(lateProblem);
      return;
    }
    this.saving.set(true);
    this.error.set(null);
    const body: OpenAccount = {
      dni: this.dni.trim(),
      first_names: this.m.first_names.trim(),
      last_names: this.m.last_names.trim(),
      phone: this.m.phone?.trim() || null,
      address: this.m.address?.trim() || null,
      credit_limit: String(this.m.credit_limit),
      cutoff_day: this.m.cutoff_day || null,
      payment_day: this.m.payment_day || null,
      tea: this.m.tea ? String(this.m.tea) : null,
      late_tea: this.m.late_tea ? String(this.m.late_tea) : null,
      max_weeks: this.m.max_weeks || null,
    };
    this.customersApi.openAccount(body).subscribe({
      next: (o) => {
        this.saving.set(false);
        this.opened.set(o);
      },
      error: (e) => {
        this.saving.set(false);
        this.error.set(parseError(e).message);
      },
    });
  }

  reset(): void {
    this.dni = '';
    this.person.set(null);
    this.lookupDone.set(false);
    this.opened.set(null);
    this.m = this.empty();
  }

  private empty() {
    return {
      first_names: '', last_names: '', phone: '' as string | null, address: '' as string | null,
      credit_limit: '', cutoff_day: null as number | null, payment_day: null as number | null,
      tea: '', late_tea: '', max_weeks: null as number | null,
    };
  }
}
