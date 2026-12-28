"use client";

import type { ComponentProps } from "react";
import { fieldBox, focusRing } from "../../lib/recipes";
import { cn } from "../../lib/utils";

export type TextareaProps = ComponentProps<"textarea">;

export function Textarea({ className, disabled, ...props }: TextareaProps) {
  return (
    <textarea
      {...props}
      disabled={disabled}
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "field-sizing-content min-h-24 w-full px-4 py-3 text-base placeholder:text-muted-foreground sm:text-sm",
        fieldBox,
        focusRing,
        className,
      )}
    />
  );
}
