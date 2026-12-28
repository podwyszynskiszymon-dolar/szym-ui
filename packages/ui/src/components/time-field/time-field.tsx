"use client";

import type { ReactNode } from "react";
import {
  TimeField as AriaTimeField,
  FieldError,
  Label,
  Text,
  type TimeFieldProps as AriaTimeFieldProps,
  type TimeValue,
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

export type TimeFieldProps<T extends TimeValue = TimeValue> = KitProps<
  AriaTimeFieldProps<T>,
  Parameters<NonNullable<AriaTimeFieldProps<T>["onChange"]>>[0]
> &
  FieldText & {
    /** Content after the segments, such as a button. */
    endContent?: ReactNode;
  };

export function TimeField<T extends TimeValue>({
  label,
  description,
  errorMessage,
  endContent,
  className,
  ...props
}: TimeFieldProps<T>) {
  return (
    <AriaTimeField
      {...(toAriaProps(props) as AriaTimeFieldProps<T>)}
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
    </AriaTimeField>
  );
}
