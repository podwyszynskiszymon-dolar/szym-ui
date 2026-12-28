"use client";

import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import type { ComponentProps } from "react";
import { cn, mergeClass } from "../../lib/utils";

export type ScrollAreaProps = ComponentProps<typeof BaseScrollArea.Root> & {
  orientation?: "vertical" | "horizontal" | "both";
  viewportClassName?: string;
};

function Bar({ orientation }: { orientation: "vertical" | "horizontal" }) {
  return (
    <BaseScrollArea.Scrollbar
      orientation={orientation}
      className="flex touch-none select-none rounded-mini p-0.5 opacity-0 transition-opacity data-hovering:opacity-100 data-scrolling:opacity-100 data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5 motion-reduce:transition-none"
    >
      <BaseScrollArea.Thumb className="rounded-mini bg-border-input-hover data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full" />
    </BaseScrollArea.Scrollbar>
  );
}

export function ScrollArea({
  className,
  children,
  orientation = "vertical",
  viewportClassName,
  ...props
}: ScrollAreaProps) {
  return (
    <BaseScrollArea.Root
      {...props}
      className={mergeClass("relative overflow-hidden", className)}
    >
      <BaseScrollArea.Viewport
        className={cn(
          "size-full max-h-[inherit] overscroll-contain rounded-[inherit] -outline-offset-2 outline-primary-text focus-visible:outline-2",
          viewportClassName,
        )}
      >
        <BaseScrollArea.Content>{children}</BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      {orientation !== "horizontal" && <Bar orientation="vertical" />}
      {orientation !== "vertical" && <Bar orientation="horizontal" />}
      {orientation === "both" && <BaseScrollArea.Corner />}
    </BaseScrollArea.Root>
  );
}
