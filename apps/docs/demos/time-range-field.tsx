"use client";

import { parseTime, TimeRangeField } from "szym-ui";

export default function TimeRangeFieldDemo() {
  return (
    <TimeRangeField
      label="Opening hours"
      hourCycle={24}
      defaultValue={{ start: parseTime("09:00"), end: parseTime("17:00") }}
      className="max-w-[240px]"
    />
  );
}
