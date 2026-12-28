"use client";

import { DateRangeField } from "szym-ui";

export default function DateRangeFieldDemo() {
  return (
    <DateRangeField
      label="Hotel dates"
      description="Try an end date before the start."
      startName="checkIn"
      endName="checkOut"
      className="max-w-[340px]"
    />
  );
}
