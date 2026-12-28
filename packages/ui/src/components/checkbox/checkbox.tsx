"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import type { ComponentProps } from "react";
import { focusRing } from "../../lib/recipes";
import { mergeClass } from "../../lib/utils";

export type CheckboxProps = Omit<ComponentProps<typeof BaseCheckbox.Root>, "children">;

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <BaseCheckbox.Root
      {...props}
      className={mergeClass(
        `inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border-input bg-background transition-colors hover:border-border-input-hover motion-reduce:transition-none data-checked:border-primary data-checked:bg-primary data-indeterminate:border-primary data-indeterminate:bg-primary data-invalid:border-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50 ${focusRing}`,
        className,
      )}
    >
      <BaseCheckbox.Indicator className="text-primary-foreground data-unchecked:hidden">
        {props.indeterminate ? (
          <Minus aria-hidden className="size-4" strokeWidth={3} />
        ) : (
          <Check aria-hidden className="size-4" strokeWidth={3} />
        )}
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}
