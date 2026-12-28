"use client";

import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { focusRing } from "../../lib/recipes";
import { cn, mergeClass, styled } from "../../lib/utils";

export const Root = /* @__PURE__ */ styled(Accordion.Root, "w-full", "Accordion.Root");
export const Item = /* @__PURE__ */ styled(
  Accordion.Item,
  "border-b border-border",
  "Accordion.Item",
);

export interface TriggerProps extends ComponentProps<typeof Accordion.Trigger> {
  /** Heading level wrapped around the button. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export function Trigger({ className, children, level = 3, ...props }: TriggerProps) {
  const Heading = `h${level}` as const;
  return (
    <Accordion.Header render={<Heading />} className="flex">
      <Accordion.Trigger
        {...props}
        className={mergeClass(
          `group flex flex-1 cursor-pointer select-none items-center justify-between gap-4 rounded-mini py-5 text-left text-[15px] font-medium text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50 ${focusRing}`,
          className,
        )}
      >
        {children}
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-item transition-colors group-hover:bg-muted">
          <ChevronDown
            aria-hidden
            className="size-[18px] transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </Accordion.Trigger>
    </Accordion.Header>
  );
}

export function Content({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Accordion.Panel>, "className"> & { className?: string }) {
  return (
    <Accordion.Panel
      {...props}
      className="h-(--accordion-panel-height) overflow-hidden text-sm text-foreground-alt transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none"
    >
      <div className={cn("pb-6 leading-relaxed", className)}>{children}</div>
    </Accordion.Panel>
  );
}
