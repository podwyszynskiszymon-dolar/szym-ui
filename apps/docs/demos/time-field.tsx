"use client";

import { parseTime, TimeField } from "szym-ui";

export default function TimeFieldDemo() {
  return <TimeField label="Reminder" defaultValue={parseTime("08:30")} className="max-w-[200px]" />;
}
