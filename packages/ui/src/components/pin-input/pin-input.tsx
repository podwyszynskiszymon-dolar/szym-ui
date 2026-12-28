"use client";

import { OTPField } from "@base-ui/react/otp-field";
import { Fragment, useId, type ComponentProps } from "react";
import { fieldBox, focusRing } from "../../lib/recipes";
import { mergeClass } from "../../lib/utils";

export type PinInputProps = Omit<
  ComponentProps<typeof OTPField.Root>,
  "children" | "length"
> & {
  /** Number of cells. */
  length?: number;
  /** Draws a dash after every N cells. */
  groupSize?: number;
  /** Marks the code as wrong and shakes the cells once. */
  invalid?: boolean;
  /** Accessible name for the cells after the first, which uses the field's label. */
  getCellLabel?: (index: number, length: number) => string;
};

export function PinInput({
  className,
  length = 6,
  groupSize,
  invalid,
  id: idProp,
  "aria-label": ariaLabel,
  getCellLabel = (index, total) => `Character ${index + 1} of ${total}`,
  ...props
}: PinInputProps) {
  const autoId = useId();
  const id = idProp ?? autoId;

  return (
    <OTPField.Root
      {...props}
      id={id}
      length={length}
      {...(invalid && { "data-invalid": "" })}
      className={mergeClass("flex items-center gap-2 data-invalid:animate-shake motion-reduce:animate-none", className)}
    >
      {ariaLabel && (
        <label htmlFor={id} className="sr-only">
          {ariaLabel}
        </label>
      )}
      {Array.from({ length }, (_, index) => (
        <Fragment key={index}>
          {groupSize && index > 0 && index % groupSize === 0 ? (
            <span aria-hidden className="h-0.5 w-3 rounded-mini bg-border-input" />
          ) : null}
          <OTPField.Input
            aria-invalid={invalid || undefined}
            aria-label={index === 0 ? undefined : getCellLabel(index, length)}
            className={`h-14 w-11 text-center text-xl font-medium ${fieldBox} ${focusRing}`}
          />
        </Fragment>
      ))}
    </OTPField.Root>
  );
}
