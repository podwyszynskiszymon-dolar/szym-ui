"use client";

import type { DateFieldProps, DateValue } from "react-aria-components";
import { RangeField, type RangeFieldProps } from "../../lib/range-field";

export type DateRangeFieldProps<T extends DateValue = DateValue> = RangeFieldProps<T> &
  Pick<
    DateFieldProps<T>,
    "minValue" | "maxValue" | "granularity" | "placeholderValue" | "hourCycle" | "isDateUnavailable"
  >;

export function DateRangeField<T extends DateValue>({
  minValue, maxValue, granularity, placeholderValue, hourCycle, isDateUnavailable,
  ...props
}: DateRangeFieldProps<T>) {
  return (
    <RangeField<T>
      {...props}
      kind="date"
      fieldProps={{ minValue, maxValue, granularity, placeholderValue, hourCycle, isDateUnavailable }}
    />
  );
}
