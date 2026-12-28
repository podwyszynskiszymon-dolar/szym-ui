"use client";

import {
  Calendar as AriaCalendar,
  type CalendarProps as AriaCalendarProps,
  type DateValue,
} from "react-aria-components";
import { toAriaProps, type KitProps } from "../../lib/aria-props";
import { CalendarBody, calendarBox } from "../../lib/date-parts";
import { cn } from "../../lib/utils";

export type CalendarProps<T extends DateValue = DateValue> = Omit<
  KitProps<AriaCalendarProps<T>, Parameters<NonNullable<AriaCalendarProps<T>["onChange"]>>[0]>,
  "visibleDuration" | "required" | "selectionMode"
> & {
  /** Months shown side by side. */
  numberOfMonths?: number;
};

export function Calendar<T extends DateValue>({
  className,
  numberOfMonths = 1,
  ...props
}: CalendarProps<T>) {
  return (
    <AriaCalendar
      {...(toAriaProps(props) as AriaCalendarProps<T>)}
      visibleDuration={{ months: numberOfMonths }}
      className={cn(calendarBox, className)}
    >
      <CalendarBody months={numberOfMonths} />
    </AriaCalendar>
  );
}
