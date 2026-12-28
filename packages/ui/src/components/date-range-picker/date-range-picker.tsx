"use client";

import { useRef, useState } from "react";
import type { DateValue } from "react-aria-components";
import { PickerContent, PickerTrigger } from "../../lib/picker-popover";
import { RangeField, type RangeValue } from "../../lib/range-field";
import { useControllable } from "../../lib/use-controllable";
import type { DateRangeFieldProps } from "../date-range-field/date-range-field";
import * as Popover from "../popover/popover";
import { RangeCalendar } from "../range-calendar/range-calendar";

/** Works with whole days. For times, pair two `DatePicker`s. */
export type DateRangePickerProps = Omit<
  DateRangeFieldProps<DateValue>,
  "granularity" | "hourCycle" | "placeholderValue"
> & {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  numberOfMonths?: number;
  /** Keeps the calendar open after a range is picked. */
  keepOpen?: boolean;
  /** Accessible name for the calendar button and popup. */
  calendarLabel?: string;
};

export function DateRangePicker({
  value: controlled,
  defaultValue = null,
  onValueChange,
  open: controlledOpen,
  onOpenChange,
  numberOfMonths,
  keepOpen = false,
  calendarLabel = "Choose dates",
  minValue,
  maxValue,
  isDateUnavailable,
  ...props
}: DateRangePickerProps) {
  const anchor = useRef<HTMLDivElement>(null);
  const [value, setValue] = useControllable<RangeValue<DateValue> | null>(
    controlled,
    defaultValue,
    onValueChange,
  );
  const [open, setOpen] = useState(false);
  const isOpen = controlledOpen ?? open;
  const changeOpen = (next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  };
  // A calendar can't show an end before its start, so wait until the text input is fixed.
  const ordered = value && value.end.compare(value.start) >= 0 ? value : null;

  return (
    <Popover.Root open={isOpen} onOpenChange={(next) => changeOpen(next)}>
      <RangeField<DateValue>
        {...props}
        kind="date"
        fieldProps={{ minValue, maxValue, isDateUnavailable }}
        value={value}
        onValueChange={setValue}
        shellRef={anchor}
        endContent={
          <PickerTrigger label={calendarLabel} disabled={props.disabled || props.readOnly} />
        }
      />
      <PickerContent anchor={anchor} label={calendarLabel}>
        <RangeCalendar<DateValue>
          aria-label={calendarLabel}
          value={ordered}
          onValueChange={(next) => {
            setValue(next);
            if (!keepOpen) changeOpen(false);
          }}
          minValue={minValue}
          maxValue={maxValue}
          isDateUnavailable={isDateUnavailable}
          numberOfMonths={numberOfMonths}
          className="border-0 bg-transparent shadow-none"
        />
      </PickerContent>
    </Popover.Root>
  );
}
