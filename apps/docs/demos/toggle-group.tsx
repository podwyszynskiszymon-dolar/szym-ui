"use client";

import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";
import { ToggleGroup } from "szym-ui";

export default function ToggleGroupDemo() {
  return (
    <ToggleGroup.Root aria-label="Text alignment" defaultValue={["left"]}>
      <ToggleGroup.Item value="left" aria-label="Left"><AlignLeft aria-hidden className="size-5" /></ToggleGroup.Item>
      <ToggleGroup.Item value="center" aria-label="Center"><AlignCenter aria-hidden className="size-5" /></ToggleGroup.Item>
      <ToggleGroup.Item value="right" aria-label="Right"><AlignRight aria-hidden className="size-5" /></ToggleGroup.Item>
    </ToggleGroup.Root>
  );
}
