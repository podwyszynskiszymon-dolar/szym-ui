"use client";

import { Checkbox, Label } from "szym-ui";

export default function CheckboxDemo() {
  return (
    <Label className="flex cursor-pointer items-center gap-3">
      <Checkbox name="newsletter" defaultChecked />
      Email me about new prints
    </Label>
  );
}
