"use client";

import type { ReactNode } from "react";
import {
  DateField as AriaDateField,
  FieldError,
  Label,
  Text,
  type DateFieldProps as AriaDateFieldProps,
  type DateValue,
} from "react-aria-components";
import { toAriaProps, type KitProps } from "../../lib/aria-props";
import {
  fieldError,
  fieldHint,
  fieldLabel,
  fieldRoot,
  fieldShell,
  Segments,
  type FieldText,
} from "../../lib/date-parts";
import { cn } from "../../lib/utils";

export type DateFieldProps<T extends DateValue = DateValue> = KitProps<
  AriaDateFieldProps<T>,
  Parameters<NonNullable<AriaDateFieldProps<T>["onChange"]>>[0]
> &
  FieldText & {
    /** Content after the segments, such as a button. */
    endContent?: ReactNode;
  };

export function DateField<T extends DateValue>({
  label,
  description,
  errorMessage,
  endContent,
  className,
  ...props
}: DateFieldProps<T>) {
  return (
    <AriaDateField
      {...(toAriaProps(props) as AriaDateFieldProps<T>)}
      className={cn(fieldRoot, className)}
    >
      {label != null && <Label className={fieldLabel}>{label}</Label>}
      <div className={fieldShell}>
        <Segments />
        {endContent != null && <span className="ml-auto flex">{endContent}</span>}
      </div>
      {description != null && (
        <Text slot="description" className={fieldHint}>
          {description}
        </Text>
      )}
      <FieldError className={fieldError}>{errorMessage}</FieldError>
    </AriaDateField>
  );
}
