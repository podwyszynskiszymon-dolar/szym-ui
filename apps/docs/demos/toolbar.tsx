"use client";

import { Bold, Italic, Strikethrough } from "lucide-react";
import { Toolbar } from "szym-ui";

export default function ToolbarDemo() {
  return (
    <Toolbar.Root aria-label="Formatting">
      <Toolbar.ToggleGroup multiple aria-label="Text style">
        <Toolbar.ToggleItem value="bold" aria-label="Bold"><Bold aria-hidden className="size-4" /></Toolbar.ToggleItem>
        <Toolbar.ToggleItem value="italic" aria-label="Italic"><Italic aria-hidden className="size-4" /></Toolbar.ToggleItem>
        <Toolbar.ToggleItem value="strike" aria-label="Strikethrough"><Strikethrough aria-hidden className="size-4" /></Toolbar.ToggleItem>
      </Toolbar.ToggleGroup>
      <Toolbar.Separator />
      <Toolbar.Button>Add link</Toolbar.Button>
      <Toolbar.Button>Add image</Toolbar.Button>
    </Toolbar.Root>
  );
}
