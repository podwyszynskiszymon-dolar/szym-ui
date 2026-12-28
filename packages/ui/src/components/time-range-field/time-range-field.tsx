"use client";

import type { TimeFieldProps, TimeValue } from "react-aria-components";
import { RangeField, type RangeFieldProps } from "../../lib/range-field";

export type TimeRangeFieldProps<T extends TimeValue = TimeValue> = RangeFieldProps<T> &
  Pick<
    TimeFieldProps<T>,
    "minValue" | "maxValue" | "granularity" | "placeholderValue" | "hourCycle"
  >;

export function TimeRangeField<T extends TimeValue>({
  minValue, maxValue, granularity, placeholderValue, hourCycle,
  ...props
}: TimeRangeFieldProps<T>) {
  return (
    <RangeField<T>
      {...props}
      kind="time"
      fieldProps={{ minValue, maxValue, granularity, placeholderValue, hourCycle }}
    />
  );
}
