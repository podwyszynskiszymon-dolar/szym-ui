"use client";

import { Meter } from "szym-ui";

export default function MeterDemo() {
  return <Meter label="Storage used" value={72} showValue className="max-w-xs" />;
}
