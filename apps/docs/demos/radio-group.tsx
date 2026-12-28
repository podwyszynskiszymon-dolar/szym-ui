"use client";

import { Label, RadioGroup } from "szym-ui";

export default function RadioGroupDemo() {
  return (
    <RadioGroup.Root defaultValue="a3" aria-label="Print size">
      {[["a4", "A4, 21 × 30 cm"], ["a3", "A3, 30 × 42 cm"], ["a2", "A2, 42 × 59 cm"]].map(([value, label]) => (
        <Label key={value} className="flex cursor-pointer items-center gap-3">
          <RadioGroup.Item value={value} />
          {label}
        </Label>
      ))}
    </RadioGroup.Root>
  );
}
