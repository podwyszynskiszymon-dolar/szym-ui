"use client";

import {
  RangeCalendar as AriaRangeCalendar,
  type RangeCalendarProps as AriaRangeCalendarProps,
  type DateValue,
} from "react-aria-components";
import { toAriaProps, type KitProps } from "../../lib/aria-props";
import { CalendarBody, calendarBox } from "../../lib/date-parts";
import { cn } from "../../lib/utils";

export type RangeCalendarProps<T extends DateValue = DateValue> = Omit<
  KitProps<
    AriaRangeCalendarProps<T>,
    Parameters<NonNullable<AriaRangeCalendarProps<T>["onChange"]>>[0]
  >,
  "visibleDuration" | "required"
> & {
  /** Months shown side by side. */
  numberOfMonths?: number;
};

export function RangeCalendar<T extends DateValue>({
  className,
  numberOfMonths = 1,
  ...props
}: RangeCalendarProps<T>) {
  return (
    <AriaRangeCalendar
      {...(toAriaProps(props) as AriaRangeCalendarProps<T>)}
      visibleDuration={{ months: numberOfMonths }}
      className={cn(calendarBox, className)}
    >
      <CalendarBody months={numberOfMonths} range />
    </AriaRangeCalendar>
  );
}
