"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentProps } from "react";
import { buttonVariants, type ButtonVariants } from "../../lib/recipes";
import { mergeClass } from "../../lib/utils";

export type ButtonProps = ComponentProps<typeof BaseButton> & ButtonVariants;

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <BaseButton
      {...props}
      className={mergeClass(buttonVariants({ variant, size }), className)}
    />
  );
}
