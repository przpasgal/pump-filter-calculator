import { type FilterFormController } from '../controller/useFilterForm';
import { PROCESSES, FILTRATION_TYPES } from '../model/catalog';
import { type FieldName } from '../model/filterForm';
import './FilterForm.css';

const formatNumber = (value: number) => value.toLocaleString('pl-PL', { maximumFractionDigits: 2 });

export function FilterForm(props: FilterFormController) {
  const { values, handleChange, touched, handleBlur, errors, input, flowM3h, handleSubmit } = props;
  const errorOf = (field: FieldName) => (touched[field] ? errors[field] : undefined);

  return (
    <form className="filter-form" onSubmit={handleSubmit}>
      <h1>Dobór filtra do kąpieli</h1>

      <div className="field">
        <label htmlFor="processKey">Rodzaj procesu</label>
        <select
          id="processKey"
          name="processKey"
          value={values.processKey}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={!!errorOf('processKey')}
          aria-describedby="processKey-error"
        >
          <option value="">Wybierz…</option>
          {PROCESSES.map((process) => (
            <option key={process.key} value={process.key}>
              {process.name}
            </option>
          ))}
        </select>
        <p id="processKey-error" className="error">
          {errorOf('processKey')}
        </p>
      </div>

      <div className="field">
        <label htmlFor="volumeL">Objętość wanny [l]</label>
        <input
          id="volumeL"
          name="volumeL"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder="np. 2000"
          value={values.volumeL}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={!!errorOf('volumeL')}
          aria-describedby="volumeL-error"
        />
        <p id="volumeL-error" className="error">
          {errorOf('volumeL')}
        </p>
      </div>

      <div className="field">
        <label htmlFor="turnoversPerHour">Liczba wymian kąpieli na godzinę [1/h]</label>
        <input
          id="turnoversPerHour"
          name="turnoversPerHour"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder="np. 3"
          value={values.turnoversPerHour}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={!!errorOf('turnoversPerHour')}
          aria-describedby="turnoversPerHour-error"
        />
        <p id="turnoversPerHour-error" className="error">
          {errorOf('turnoversPerHour')}
        </p>
      </div>

      <fieldset className="field" aria-describedby="filtrationType-error">
        <legend>Typ filtracji</legend>
        {FILTRATION_TYPES.map((type) => (
          <label key={type.key} className="radio">
            <input
              type="radio"
              name="filtrationType"
              value={type.key}
              checked={values.filtrationType === type.key}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {type.name}
          </label>
        ))}
        <p id="filtrationType-error" className="error">
          {errorOf('filtrationType')}
        </p>
      </fieldset>

      <button type="submit">Oblicz</button>

      <output className="result" aria-live="polite">
        {input && flowM3h !== null ? (
          <>
            <span className="result-label">Wymagana wydajność</span>
            <strong>Q = {formatNumber(flowM3h)} m³/h</strong>
            <span className="result-formula">
              {formatNumber(input.volumeL)} l × {formatNumber(input.turnoversPerHour)} 1/h ÷ 1000
            </span>
          </>
        ) : (
          <span className="result-label">Uzupełnij formularz, aby zobaczyć wynik.</span>
        )}
      </output>
    </form>
  );
}
