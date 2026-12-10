import { useId, type ReactNode } from "react";

export interface FormFieldControlProps {
  id: string;
  "aria-invalid": boolean | undefined;
  "aria-describedby": string | undefined;
  className: string;
}

interface FormFieldProps {
  label: string;
  error?: string;
  id?: string;
  required?: boolean;
  children: (props: FormFieldControlProps) => ReactNode;
}

export function FormField({
  label,
  error,
  id,
  required = false,
  children,
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const hasError = Boolean(error);

  const className = [
    "w-full rounded-md px-3.5 py-2.5 bg-background border text-on-surface placeholder:text-on-surface-muted font-body text-body-md focus:outline-none",
    hasError
      ? "border-error focus:border-error"
      : "border-outline focus:border-primary",
  ].join(" ");

  return (
    <label htmlFor={fieldId} className="flex flex-col gap-1.5">
      <span className="font-label text-label-md text-on-surface">
        {label}
        {required ? (
          <span className="text-error" aria-hidden="true">
            {" *"}
          </span>
        ) : null}
      </span>
      {children({
        id: fieldId,
        "aria-invalid": hasError ? true : undefined,
        "aria-describedby": hasError ? errorId : undefined,
        className,
      })}
      {error ? (
        <span id={errorId} role="alert" className="font-body text-label-sm text-error">
          {error}
        </span>
      ) : null}
    </label>
  );
}
