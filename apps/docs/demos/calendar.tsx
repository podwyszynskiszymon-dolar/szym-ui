"use client";

import { useState } from "react";
import { Calendar, type DateValue } from "szym-ui";

export default function CalendarDemo() {
  const [value, setValue] = useState<DateValue | null>(null);
  return <Calendar aria-label="Appointment date" value={value} onValueChange={setValue} />;
}
