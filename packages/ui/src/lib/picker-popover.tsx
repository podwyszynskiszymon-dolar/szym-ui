"use client";

import { CalendarDays } from "lucide-react";
import { useRef, type ReactNode, type RefObject } from "react";
import * as Popover from "../components/popover/popover";

export function PickerTrigger({ label, disabled }: { label: string; disabled?: boolean }) {
  return (
    <Popover.Trigger
      aria-label={label}
      disabled={disabled}
      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-mini text-muted-foreground outline-primary-text transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 data-disabled:pointer-events-none"
    >
      <CalendarDays aria-hidden className="size-5" />
    </Popover.Trigger>
  );
}

export function PickerContent({
  anchor,
  label,
  children,
}: {
  anchor: RefObject<HTMLElement | null>;
  label: string;
  children: ReactNode;
}) {
  const popup = useRef<HTMLDivElement>(null);
  return (
    <Popover.Content
      ref={popup}
      anchor={anchor}
      align="start"
      aria-label={label}
      // Start on the selected day (or today) instead of the "previous month" button.
      initialFocus={() => popup.current?.querySelector<HTMLElement>('td [tabindex="0"]') ?? true}
      className="max-h-(--available-height) overflow-y-auto p-0"
    >
      {children}
    </Popover.Content>
  );
}
