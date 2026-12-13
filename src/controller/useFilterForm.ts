import { type FormEvent, useState, type ChangeEvent, type FocusEvent } from 'react';
import {
  EMPTY_VALUES,
  validate,
  toFilterInput,
  calculateFlowM3h,
  type FieldName,
  type FilterFormValues,
} from '../model/filterForm';

type FieldElement = HTMLInputElement | HTMLSelectElement;

export function useFilterForm() {
  const [values, setValues] = useState<FilterFormValues>(EMPTY_VALUES);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});

  // Derived on every render instead of stored in state, so they can never drift out of sync with values.
  const errors = validate(values);
  const input = toFilterInput(values);
  const flowM3h = input ? calculateFlowM3h(input) : null;

  // Relies on every field's "name" attribute matching a "FieldName" key.
  function handleChange(event: ChangeEvent<FieldElement>) {
    const name = event.target.name as FieldName;
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  // Show errors only after the user leaves a field.
  function handleBlur(event: FocusEvent<FieldElement>) {
    const name = event.target.name as FieldName;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  // Reveal all errors at once, including fields the user has not visited yet.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ volumeL: true, turnoversPerHour: true, processKey: true, filtrationType: true });
  }

  return { values, handleChange, touched, handleBlur, errors, input, flowM3h, handleSubmit };
}

export type FilterFormController = ReturnType<typeof useFilterForm>;
