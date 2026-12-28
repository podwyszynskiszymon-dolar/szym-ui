import { createElement, type ComponentType, type ElementType } from "react";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["input", "item", "mini", "card", "card-sm", "leaf"],
      shadow: ["mini", "mini-inset", "btn", "card", "popover"],
      ease: ["spring", "glide"],
      animate: ["pop", "shake"],
      spacing: ["input", "input-sm"],
    },
  },
});

type ClassValue = string | false | null | undefined;

/** Joins class names. Later Tailwind classes win over earlier conflicting ones. */
export function cn(...classes: ClassValue[]): string {
  return twMerge(classes.filter(Boolean).join(" "));
}

/** Merges defaults into a `className` that may be a string or a function of component state. */
// oxlint-disable-next-line typescript/no-explicit-any
export function mergeClass(base: string, className: any): any {
  if (typeof className === "function") {
    return (state: unknown) => cn(base, className(state));
  }
  return cn(base, className);
}

/** Wraps a component with default classes and props while keeping its exact type. */
export function styled<C extends ElementType>(
  Component: C,
  base: string,
  displayName: string,
  defaults?: Record<string, unknown>,
): C {
  // React 19 passes `ref` as a normal prop, so spreading is enough to forward it.
  const Styled = ({ className, ...props }: Record<string, unknown>) =>
    createElement(Component as ComponentType<Record<string, unknown>>, {
      ...defaults,
      ...props,
      className: mergeClass(base, className),
    });
  Styled.displayName = displayName;
  return Styled as unknown as C;
}
