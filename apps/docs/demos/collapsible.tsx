"use client";

import { ChevronsUpDown } from "lucide-react";
import { Collapsible } from "szym-ui";

export default function CollapsibleDemo() {
  return (
    <Collapsible.Root className="w-full max-w-xs">
      <Collapsible.Trigger className="flex w-full items-center justify-between p-2 text-sm font-medium hover:bg-muted">
        3 files changed
        <ChevronsUpDown aria-hidden className="size-4" />
      </Collapsible.Trigger>
      <Collapsible.Content>
        <ul className="flex flex-col gap-2 pt-2 font-mono text-sm">
          {["index.html", "style.css", "main.js"].map((file) => (
            <li key={file} className="rounded-input border border-border px-3 py-2">
              {file}
            </li>
          ))}
        </ul>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
