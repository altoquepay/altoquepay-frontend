import { HttpErrorResponse } from '@angular/common/http';
import { parseError } from './api-error';

describe('parseError', () => {
  it('maps a business code to a Spanish message', () => {
    const err = new HttpErrorResponse({
      status: 422,
      error: { code: 'CREDIT_LIMIT_EXCEEDED', message: 'The purchase exceeds the available credit (S/ 120.00).', field: null, details: null },
    });
    const parsed = parseError(err);
    expect(parsed.code).toBe('CREDIT_LIMIT_EXCEEDED');
    expect(parsed.message).toContain('crédito disponible');
    expect(parsed.message).toContain('S/ 120.00');
  });

  it('treats a response without body as a connection error', () => {
    const parsed = parseError(new HttpErrorResponse({ status: 0 }));
    expect(parsed.code).toBe('NETWORK');
  });

  it('names the payment day when its range is wrong', () => {
    const err = new HttpErrorResponse({
      status: 422,
      error: { code: 'INVALID_DAY_RANGE', message: 'The payment day must be between 1 and 28.', field: 'payment_day', details: null },
    });
    expect(parseError(err).message).toBe('El día de pago debe estar entre 1 y 28.');
  });

  it('keeps the cutoff day message for the cutoff day', () => {
    const err = new HttpErrorResponse({
      status: 422,
      error: { code: 'INVALID_DAY_RANGE', message: 'The cutoff day must be between 1 and 25.', field: 'cutoff_day', details: null },
    });
    expect(parseError(err).message).toBe('El día de corte debe estar entre 1 y 25.');
  });

  function validationError(field: string): HttpErrorResponse {
    return new HttpErrorResponse({
      status: 422,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Input should be a valid decimal',
        field,
        details: { errors: [{ field, message: 'Input should be a valid decimal' }] },
      },
    });
  }

  it('shows a validation error in Spanish with the field label', () => {
    expect(parseError(validationError('credit_limit')).message).toBe('Revisa el campo "límite de crédito".');
  });

  it('labels a nested field by its last part', () => {
    expect(parseError(validationError('items.0.quantity')).message).toBe('Revisa el campo "cantidad".');
  });

  it('falls back to the generic message for an unknown field', () => {
    expect(parseError(validationError('foo')).message).toBe('Revisa los datos del formulario.');
  });
});

describe('parseError for payment plans and late rates', () => {
  it.each([
    ['LATE_TEA_NOT_ABOVE_TEA', 'late_tea', 'La TEA moratoria debe ser mayor que la TEA.'],
    ['INVALID_GRACE_WEEKS', 'grace_weeks', 'Las semanas de gracia solo aplican a compras en cuotas'],
    ['MAX_WEEKS_EXCEEDED', 'grace_weeks', 'semanas de gracia superan'],
  ])('explains %s in Spanish', (code, field, message) => {
    const err = new HttpErrorResponse({
      status: 422,
      error: { code, message: 'English message', field, details: null },
    });

    expect(parseError(err).message).toContain(message);
  });
});

describe('parseError for backend 2.0.0', () => {
  const fail = (code: string, field: string | null, details: object | null = null) =>
    parseError(new HttpErrorResponse({ status: 422, error: { code, message: 'English message', field, details } }));

  it.each([
    ['list_price', 'El precio de lista debe ser de al menos S/ 0.10.'],
    ['cash_price', 'El precio al contado debe ser de al menos S/ 0.10.'],
  ])('names the %s in PRICE_TOO_LOW', (field, message) => {
    expect(fail('PRICE_TOO_LOW', field, { min: '0.10' }).message).toBe(message);
  });

  it('falls back to the generic price message without field', () => {
    expect(fail('PRICE_TOO_LOW', null).message).toBe('El precio debe ser de al menos S/ 0.10.');
  });

  it('explains TEA_NOT_ABOVE_ZERO on a form field', () => {
    expect(fail('TEA_NOT_ABOVE_ZERO', 'tea').message).toBe('La TEA debe ser mayor que 0.');
  });

  it('explains TEA_NOT_ABOVE_ZERO of the customer account when there is no field', () => {
    expect(fail('TEA_NOT_ABOVE_ZERO', null).message).toBe(
      'La cuenta de este cliente tiene TEA 0. Edita primero su TEA para poder venderle al crédito.',
    );
  });

  it('says the weeks range is 1 to 20', () => {
    expect(fail('INVALID_MAX_WEEKS', 'max_weeks').message).toBe('Las semanas máximas deben estar entre 1 y 20.');
  });

  it('suggests fewer installments when the debt is paid off before the last one', () => {
    expect(fail('TOO_MANY_INSTALLMENTS', 'installments_count').message).toBe(
      'Con este monto la deuda se paga antes de la última cuota. Elige menos cuotas.',
    );
  });

  it('shows the maximum weeks the API sends in details', () => {
    expect(fail('MAX_WEEKS_EXCEEDED', 'grace_weeks', { max: 12 }).message).toMatch(/\(12\)$/);
  });
});
