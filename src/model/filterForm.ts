import type { FiltrationType } from './catalog';

// Kept as strings so that half-typed input such as "2000," survives re-renders.
export interface FilterFormValues {
  volumeL: string;
  turnoversPerHour: string;
  processKey: string;
  filtrationType: FiltrationType | '';
}

export type FieldName = keyof FilterFormValues;
export type FilterFormErrors = Partial<Record<FieldName, string>>;

export interface FilterInput {
  volumeL: number;
  turnoversPerHour: number;
  processKey: string;
  filtrationType: FiltrationType;
}

export const EMPTY_VALUES: FilterFormValues = {
  volumeL: '',
  turnoversPerHour: '',
  processKey: '',
  filtrationType: '',
};

// Polish users type a decimal comma ("2,5"), which Number() alone rejects.
export function parseDecimal(text: string): number | null {
  const normalized = text.trim().replace(',', '.');
  if (normalized === '') return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

function validatePositiveNumber(text: string, label: string): string | undefined {
  const value = parseDecimal(text);
  if (value === null) return `Podaj ${label} jako liczbę, np. 2000 lub 2,5.`;
  if (value <= 0) return 'Wartość musi być większa od zera.';
  return undefined;
}

export function validate(values: FilterFormValues): FilterFormErrors {
  const errors: FilterFormErrors = {};

  const volumeError = validatePositiveNumber(values.volumeL, 'objętość');
  if (volumeError) errors.volumeL = volumeError;

  const turnoversError = validatePositiveNumber(values.turnoversPerHour, 'liczbę wymian');
  if (turnoversError) errors.turnoversPerHour = turnoversError;

  if (values.processKey === '') errors.processKey = 'Wybierz rodzaj procesu.';
  if (values.filtrationType === '') errors.filtrationType = 'Wybierz typ filtracji.';

  return errors;
}

export function toFilterInput(values: FilterFormValues): FilterInput | null {
  if (Object.keys(validate(values)).length > 0) return null;
  return {
    volumeL: parseDecimal(values.volumeL)!,
    turnoversPerHour: parseDecimal(values.turnoversPerHour)!,
    processKey: values.processKey,
    filtrationType: values.filtrationType as FiltrationType,
  };
}

/** Q [m³/h] = V [l] * n [1/h] / 1000 */
export function calculateFlowM3h(input: FilterInput): number {
  return (input.volumeL * input.turnoversPerHour) / 1000;
}
