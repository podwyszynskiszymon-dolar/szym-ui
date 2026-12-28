"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "szym-ui";

export default function ButtonVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="sm">Primary</Button>
      <Button size="sm" variant="secondary">Secondary</Button>
      <Button size="sm" variant="outline">Outline</Button>
      <Button size="sm" variant="ghost">Ghost</Button>
      <Button size="sm" variant="destructive">
        <Trash2 aria-hidden className="size-4" /> Destructive
      </Button>
      <Button size="sm" variant="link">Link</Button>
      <Button size="icon" aria-label="Add">
        <Plus aria-hidden className="size-5" />
      </Button>
      <Button size="sm" disabled>Disabled</Button>
    </div>
  );
}
