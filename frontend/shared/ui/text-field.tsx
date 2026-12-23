"use client";

import { type ChangeEvent, type HTMLAttributes, useId } from "react";
import { INPUT_CLASS, INPUT_UNDERLINE_CLASS } from "./control";

const VARIANTS = {
  box: { label: "mb-1.5 block type-label text-ink-mid", input: INPUT_CLASS },
  underline: {
    label:
      "mb-2 block type-label text-ink-soft transition-colors group-focus-within:text-ink",
    input: INPUT_UNDERLINE_CLASS,
  },
};

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength: number;
  variant?: keyof typeof VARIANTS;
  /** Renders a textarea instead of an input. */
  rows?: number;
  error?: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
}

/**
 * Labelled form control shared by the
 * application and contact forms. A validation error renders inline and is
 * announced for the control via aria-invalid + aria-describedby.
 */
export function TextField({
  label,
  value,
  onChange,
  maxLength,
  variant = "box",
  rows,
  error,
  type = "text",
  required,
  placeholder,
  autoComplete,
  inputMode,
}: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const shared = {
    id,
    autoComplete,
    inputMode,
    value,
    required,
    maxLength,
    placeholder,
    className: VARIANTS[variant].input,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(e.target.value),
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };
  return (
    // The error is outside the label, or it would become part of the name.
    <div className="group">
      <label htmlFor={id} className={VARIANTS[variant].label}>
        {label}
      </label>
      {rows ? (
        <textarea rows={rows} {...shared} />
      ) : (
        <input type={type} {...shared} />
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 animate-in type-caption text-accent-error duration-200 fade-in-0"
        >
          {error}
        </p>
      )}
    </div>
  );
}
