"use client";

import { Calendar, getLocalTimeZone, today } from "szym-ui";

export default function CalendarMonthsDemo() {
  return (
    <Calendar
      aria-label="Delivery date"
      numberOfMonths={2}
      minValue={today(getLocalTimeZone())}
      isDateUnavailable={(date) => date.toDate("UTC").getUTCDay() === 0}
    />
  );
}
