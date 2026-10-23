import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { Icon } from "./Icon";

// Material 3 outlined text field with a floating label. Built for the contact
// card, which sits on the inverse surface, so errors use the inverse error color.

const control =
  "peer w-full rounded-xl border border-outline bg-surface px-4 pb-2 pt-[22px] text-base text-on-surface outline-none transition-colors focus:border-2 focus:border-primary focus:px-[15px] aria-[invalid=true]:border-2 aria-[invalid=true]:border-error aria-[invalid=true]:px-[15px]";

const floatingLabel =
  "pointer-events-none absolute left-4 top-4 text-base text-on-surface-variant transition-all duration-200 ease-emphasized peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs";

interface BaseProps {
  id: string;
  label: string;
  error?: string;
}

type TextFieldProps = BaseProps &
  (
    | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
    | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
  );

function ErrorText({ id, error }: { id: string; error?: string }) {
  return error ? (
    <p id={`${id}-error`} className="mx-4 mt-1 mb-0 text-xs text-error-on-inverse">
      {error}
    </p>
  ) : null;
}

export function TextField(props: TextFieldProps) {
  const { id, label, error, multiline, ...rest } = props;
  const a11y = {
    id,
    placeholder: " ",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
  };
  return (
    <div>
      <div className="relative">
        {multiline ? (
          <textarea {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} {...a11y} className={`${control} min-h-36 resize-y`} />
        ) : (
          <input {...(rest as InputHTMLAttributes<HTMLInputElement>)} {...a11y} className={control} />
        )}
        <label htmlFor={id} className={floatingLabel}>
          {label}
          {rest.required && <span aria-hidden="true"> *</span>}
        </label>
      </div>
      <ErrorText id={id} error={error} />
    </div>
  );
}

type SelectFieldProps = BaseProps & Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> & { options: string[] };

export function SelectField({ id, label, options, error, ...rest }: SelectFieldProps) {
  return (
    <div className="relative">
      <select {...rest} id={id} className={`${control} appearance-none pr-12`}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <label htmlFor={id} className="pointer-events-none absolute left-4 top-1.5 text-xs text-primary">
        {label}
      </label>
      <Icon name="keyboard_arrow_down" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
    </div>
  );
}
