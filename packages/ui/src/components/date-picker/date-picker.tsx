"use client";

import { toCalendarDateTime } from "@internationalized/date";
import { useRef, useState } from "react";
import type { DateValue } from "react-aria-components";
import { PickerContent, PickerTrigger } from "../../lib/picker-popover";
import { useControllable } from "../../lib/use-controllable";
import { Calendar } from "../calendar/calendar";
import { DateField, type DateFieldProps } from "../date-field/date-field";
import * as Popover from "../popover/popover";

export type DatePickerProps = Omit<DateFieldProps<DateValue>, "endContent"> & {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  numberOfMonths?: number;
  /** Keeps the calendar open after a day is picked. */
  keepOpen?: boolean;
  /** Accessible name for the calendar button and popup. */
  calendarLabel?: string;
};

export function DatePicker({
  value: controlled,
  defaultValue = null,
  onValueChange,
  open: controlledOpen,
  onOpenChange,
  numberOfMonths,
  keepOpen = false,
  calendarLabel = "Choose date",
  className,
  ...props
}: DatePickerProps) {
  const anchor = useRef<HTMLDivElement>(null);
  const [value, setValue] = useControllable<DateValue | null>(controlled, defaultValue, onValueChange);
  const [open, setOpen] = useState(false);
  const isOpen = controlledOpen ?? open;
  const changeOpen = (next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  };
  const hasTime = props.granularity !== undefined && props.granularity !== "day";

  return (
    <Popover.Root open={isOpen} onOpenChange={(next) => changeOpen(next)}>
      <div ref={anchor} className={className}>
        <DateField<DateValue>
          {...props}
          value={value}
          onValueChange={setValue}
          endContent={
            <PickerTrigger label={calendarLabel} disabled={props.disabled || props.readOnly} />
          }
        />
      </div>
      <PickerContent anchor={anchor} label={calendarLabel}>
        <Calendar<DateValue>
          aria-label={calendarLabel}
          value={value}
          onValueChange={(next) => {
            setValue(hasTime && !("hour" in next) ? toCalendarDateTime(next) : next);
            if (!keepOpen) changeOpen(false);
          }}
          minValue={props.minValue}
          maxValue={props.maxValue}
          isDateUnavailable={props.isDateUnavailable}
          numberOfMonths={numberOfMonths}
          className="border-0 bg-transparent shadow-none"
        />
      </PickerContent>
    </Popover.Root>
  );
}
