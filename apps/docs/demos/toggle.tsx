"use client";

import { Bold } from "lucide-react";
import { Toggle } from "szym-ui";

export default function ToggleDemo() {
  return (
    <Toggle aria-label="Bold" defaultPressed>
      <Bold aria-hidden className="size-5" />
    </Toggle>
  );
}
