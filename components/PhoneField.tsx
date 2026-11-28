"use client";

import { COUNTRIES } from "@/lib/countries";
import s from "./phone.module.css";

/**
 * Country picker plus local number. Defaults to the United States (+1).
 * The parent keeps both values and turns them into E.164 with toE164().
 */
export default function PhoneField({
  country,
  number,
  onCountry,
  onNumber,
  selectClassName,
  inputClassName,
  numberLabel = "Mobile number",
  showLabels,
  invalid,
  describedBy,
  id = "f-phone",
  stacked,
  compact,
  placeholder,
  onBlur,
}: {
  country: string;
  number: string;
  onCountry: (iso: string) => void;
  onNumber: (v: string) => void;
  selectClassName?: string;
  inputClassName?: string;
  numberLabel?: string;
  showLabels?: { country: string; labelClassName?: string };
  invalid?: boolean;
  describedBy?: string;
  id?: string;
  /** One field per row, for narrow cards. */
  stacked?: boolean;
  /** Country as a small tag at the start of the number box (application form, 27 Nov). */
  compact?: boolean;
  placeholder?: string;
  onBlur?: () => void;
}) {
  const selectId = `${id}-country`;
  if (compact) {
    const c = COUNTRIES.find((x) => x.iso === country) ?? COUNTRIES[0];
    return (
      <div className={`${s.compact} ${inputClassName ?? ""}`} data-invalid={invalid || undefined}>
        <span className={s.prefix}>
          <span aria-hidden="true">
            {c.iso} +{c.dial}
          </span>
          <select
            id={selectId}
            className={s.prefixSelect}
            value={country}
            onChange={(e) => onCountry(e.target.value)}
            aria-label="Country for your mobile number"
            autoComplete="tel-country-code"
          >
            {COUNTRIES.map((x) => (
              <option key={x.iso} value={x.iso}>
                {x.name} (+{x.dial})
              </option>
            ))}
          </select>
        </span>
        <input
          id={id}
          className={s.compactInput}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder={placeholder ?? numberLabel}
          aria-label={numberLabel}
          value={number}
          onChange={(e) => onNumber(e.target.value)}
          onBlur={onBlur}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
        />
      </div>
    );
  }
  return (
    <div className={stacked ? `${s.row} ${s.stacked}` : s.row}>
      <div className={s.cell}>
        {showLabels ? (
          <label htmlFor={selectId} className={showLabels.labelClassName}>
            {showLabels.country}
          </label>
        ) : null}
        <select
          id={selectId}
          className={`${selectClassName ?? ""} ${s.select}`}
          value={country}
          onChange={(e) => onCountry(e.target.value)}
          aria-label={showLabels ? undefined : "Country for your mobile number"}
          autoComplete="tel-country-code"
        >
          {COUNTRIES.map((c) => (
            <option key={c.iso} value={c.iso}>
              {c.name} (+{c.dial})
            </option>
          ))}
        </select>
      </div>
      <div className={s.cell}>
        {showLabels ? (
          <label htmlFor={id} className={showLabels.labelClassName}>
            {numberLabel}
          </label>
        ) : null}
        <input
          id={id}
          className={inputClassName}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder={showLabels ? undefined : numberLabel}
          aria-label={showLabels ? undefined : numberLabel}
          value={number}
          onChange={(e) => onNumber(e.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
        />
      </div>
    </div>
  );
}
