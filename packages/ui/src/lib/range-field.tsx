"use client";

import { useId, useState, type ReactNode, type Ref } from "react";
import {
  DateField,
  TimeField,
  type DateFieldProps,
  type DateValue,
  type TimeFieldProps,
  type TimeValue,
} from "react-aria-components";
import type { KitFieldProps } from "./aria-props";
import {
  fieldError,
  fieldHint,
  fieldLabel,
  fieldRoot,
  fieldShell,
  Segments,
  type FieldText,
} from "./date-parts";
import { cn } from "./utils";

export interface RangeValue<T> {
  start: T;
  end: T;
}

interface Partial<T> {
  start: T | null;
  end: T | null;
}

export interface RangeFieldProps<T> extends KitFieldProps, FieldText {
  /** Selected range (controlled). `null` means empty. */
  value?: RangeValue<T> | null;
  defaultValue?: RangeValue<T> | null;
  /** Called with a range once both ends are filled, and with `null` when one is cleared. */
  onValueChange?: (value: RangeValue<T> | null) => void;
  /** Form field names for the two ends. */
  startName?: string;
  endName?: string;
  startLabel?: string;
  endLabel?: string;
  /** Message shown when the end is before the start. */
  orderMessage?: ReactNode;
  className?: string;
  "aria-label"?: string;
}

const complete = <T,>({ start, end }: Partial<T>): RangeValue<T> | null =>
  start && end ? { start, end } : null;

const same = <T,>(a: RangeValue<T> | null, b: RangeValue<T> | null) =>
  a === b || (!!a && !!b && String(a.start) === String(b.start) && String(a.end) === String(b.end));

const empty = { start: null, end: null };

export type InternalRangeFieldProps<T> = RangeFieldProps<T> & {
  kind: "date" | "time";
  /** Options passed to both inner fields. */
  fieldProps?: object;
  endContent?: ReactNode;
  shellRef?: Ref<HTMLDivElement>;
};

/** Two date or time fields that act as one start/end input. */
export function RangeField<T extends DateValue | TimeValue>({
  kind,
  fieldProps,
  value,
  defaultValue = null,
  onValueChange,
  startName,
  endName,
  startLabel = kind === "date" ? "Start date" : "Start time",
  endLabel = kind === "date" ? "End date" : "End time",
  orderMessage = "The end can't be before the start.",
  label,
  description,
  errorMessage,
  endContent,
  shellRef,
  disabled,
  readOnly,
  required,
  invalid,
  className,
  "aria-label": ariaLabel,
}: InternalRangeFieldProps<T>) {
  const id = useId();
  const [ends, setEnds] = useState<Partial<T>>(value ?? defaultValue ?? empty);
  const [seen, setSeen] = useState(value);

  // Follow outside changes, but keep a half-filled field that merely reported `null`.
  if (value !== undefined && !same(value, seen ?? null)) {
    setSeen(value);
    if (!same(value, complete(ends))) setEnds(value ?? empty);
  }

  const update = (key: "start" | "end") => (next: T | null) => {
    const before = complete(ends);
    const updated = { ...ends, [key]: next };
    const after = complete(updated);
    setEnds(updated);
    if (!same(before, after)) onValueChange?.(after);
  };

  const reversed =
    !!ends.start && !!ends.end && (ends.end as DateValue).compare(ends.start as DateValue) < 0;
  const isInvalid = invalid || reversed;
  const error = reversed ? orderMessage : invalid ? errorMessage : null;

  const Field = (kind === "date" ? DateField : TimeField) as React.ComponentType<
    DateFieldProps<DateValue> | TimeFieldProps<TimeValue>
  >;
  const describedBy =
    [description != null && `${id}-hint`, error != null && `${id}-error`]
      .filter(Boolean)
      .join(" ") || undefined;

  const end = (key: "start" | "end", name: string | undefined, text: string) => (
    <Field
      {...fieldProps}
      aria-label={text}
      aria-describedby={describedBy}
      name={name}
      value={ends[key] as never}
      onChange={update(key) as never}
      isDisabled={disabled}
      isReadOnly={readOnly}
      isRequired={required}
      isInvalid={isInvalid}
    >
      <Segments />
    </Field>
  );

  return (
    <div
      role="group"
      aria-labelledby={label != null ? `${id}-label` : undefined}
      aria-label={ariaLabel}
      data-invalid={isInvalid ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cn(fieldRoot, className)}
    >
      {label != null && (
        <span id={`${id}-label`} className={fieldLabel}>
          {label}
        </span>
      )}
      <div ref={shellRef} className={fieldShell}>
        {end("start", startName, startLabel)}
        <span aria-hidden className="px-1 text-muted-foreground">
          –
        </span>
        {end("end", endName, endLabel)}
        {endContent != null && <span className="ml-auto flex">{endContent}</span>}
      </div>
      {description != null && (
        <span id={`${id}-hint`} className={fieldHint}>
          {description}
        </span>
      )}
      {error != null && (
        <span id={`${id}-error`} className={fieldError}>
          {error}
        </span>
      )}
    </div>
  );
}
