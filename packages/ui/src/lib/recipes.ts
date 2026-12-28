import { tv, type VariantProps } from "tailwind-variants";

export const focusRing =
  "outline-offset-2 outline-primary-text focus-visible:outline-2";

/** Field shell shared by inputs, select triggers and date fields. */
export const fieldBox =
  "border border-border-input bg-background text-foreground rounded-input hover:border-border-input-hover transition-colors motion-reduce:transition-none data-invalid:border-destructive aria-invalid:border-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50";

/** Surface shared by every floating popup. */
export const popup =
  "border border-border bg-background-alt text-foreground shadow-popover rounded-card-sm outline-none origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none motion-reduce:transition-none";

export const positioner = "z-50 outline-none";

/** Row shared by menus, selects, comboboxes and command lists. */
export const listItem =
  "relative flex min-h-9 w-full cursor-default select-none items-center gap-2 rounded-item px-3 py-1.5 text-sm font-medium text-foreground outline-none data-highlighted:bg-(color:--item-highlight) data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:shrink-0";

export const groupLabel =
  "px-3 pt-2 pb-1 text-xs font-medium text-muted-foreground";

export const listSeparator = "-mx-1 my-1 h-px bg-border";

export const buttonVariants = tv(
  {
    base: `inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-input font-semibold transition-[background-color,border-color,color,opacity,scale] duration-200 ease-spring active:scale-[0.96] motion-reduce:transition-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:shrink-0 ${focusRing}`,
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground shadow-mini hover:bg-primary/90",
        secondary: "bg-muted text-foreground shadow-mini hover:bg-muted/70",
        outline:
          "border border-border-input bg-background text-foreground shadow-btn hover:border-border-input-hover hover:bg-muted",
        ghost: "text-foreground hover:bg-muted",
        destructive:
          "border border-destructive/50 bg-background text-destructive shadow-btn hover:border-destructive hover:bg-destructive/10",
        link: "text-primary-text underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-input-sm px-4 text-sm",
        md: "h-input px-5 text-[15px]",
        icon: "size-input-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
  { twMerge: false },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;

export const toggleItem = `inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-item text-sm font-medium text-foreground-alt transition-[background-color,color,scale] duration-200 ease-spring hover:bg-muted hover:text-foreground active:scale-[0.94] motion-reduce:transition-none data-pressed:bg-(color:--item-highlight) data-pressed:text-foreground data-disabled:pointer-events-none data-disabled:opacity-50 ${focusRing}`;

export const dialogBackdrop =
  "fixed inset-0 z-50 bg-overlay transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none";
export const dialogViewport =
  "fixed inset-0 z-50 grid place-items-center overflow-y-auto overscroll-contain p-4";
export const dialogPopup =
  "relative w-full max-w-[490px] rounded-card border border-border bg-background p-5 text-foreground shadow-popover outline-none transition-[opacity,scale] duration-200 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 data-nested-dialog-open:scale-[0.97] motion-reduce:transition-none";
export const dialogTitle = "text-lg font-semibold tracking-tight text-foreground";
export const dialogDescription = "mt-1.5 text-sm text-foreground-alt";

/** Popup that holds a list. Pair it with `Glide`, which needs a positioned, isolated parent. */
export const listPopup = `${popup} relative isolate overflow-y-auto p-1`;

export const menuPopup = `${listPopup} max-h-(--available-height) min-w-52`;
