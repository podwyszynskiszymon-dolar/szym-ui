"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { Search } from "lucide-react";
import { useState, type ComponentProps, type ReactNode } from "react";
import { Glide } from "../../lib/motion";
import {
  dialogBackdrop,
  dialogPopup,
  groupLabel,
  listItem,
  listSeparator,
} from "../../lib/recipes";
import { cn, mergeClass, styled } from "../../lib/utils";

export interface RootProps<Item> {
  /** Items to filter: a flat array, or groups shaped `{ value, items }`. */
  items: readonly Item[] | readonly { value: string; items: readonly Item[] }[];
  /** Text used for filtering when items are objects without a `label`. */
  itemToString?: (item: Item) => string;
  /** Custom filter. Pass `null` when `items` is already filtered. */
  filter?: ((item: Item, query: string) => boolean) | null;
  /** Search text (controlled). */
  query?: string;
  onQueryChange?: (query: string) => void;
  className?: string;
  children: ReactNode;
}

export function Root<Item>({
  items,
  itemToString,
  filter,
  query,
  onQueryChange,
  className,
  children,
}: RootProps<Item>) {
  const [internal, setInternal] = useState("");
  return (
    <Autocomplete.Root
      items={items as readonly Item[]}
      itemToStringValue={itemToString as never}
      filter={filter as never}
      value={query ?? internal}
      onValueChange={(next, details) => {
        // Running a command must not write its name into the search box.
        if (details.reason === "item-press") return;
        setInternal(next);
        onQueryChange?.(next);
      }}
      open
      inline
      autoHighlight="always"
      keepHighlight
    >
      <div className={cn("flex w-full flex-col overflow-hidden rounded-card bg-background-alt text-foreground", className)}>
        {children}
      </div>
    </Autocomplete.Root>
  );
}

export function Input({ className, ...props }: ComponentProps<typeof Autocomplete.Input>) {
  return (
    <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-4">
      <Search aria-hidden className="size-5 shrink-0 text-muted-foreground" />
      <Autocomplete.Input
        {...props}
        className={mergeClass(
          "h-full min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground",
          className,
        )}
      />
    </div>
  );
}

export function List({ className, children, ...props }: ComponentProps<typeof Autocomplete.List>) {
  return (
    <Autocomplete.List
      {...props}
      className={mergeClass(
        "relative isolate max-h-80 scroll-py-2 overflow-y-auto overscroll-contain p-2 data-empty:p-0",
        className,
      )}
    >
      <Glide match="[data-highlighted]" cascadeItems />
      {typeof children === "function" ? (
        <Autocomplete.Collection>{children}</Autocomplete.Collection>
      ) : (
        children
      )}
    </Autocomplete.List>
  );
}
export const Empty = /* @__PURE__ */ styled(
  Autocomplete.Empty,
  "px-4 py-10 text-center text-sm text-muted-foreground empty:p-0",
  "Command.Empty",
);
export const Group = Autocomplete.Group;
export const Collection = Autocomplete.Collection;
export const GroupLabel = /* @__PURE__ */ styled(
  Autocomplete.GroupLabel,
  groupLabel,
  "Command.GroupLabel",
);
export const Item = /* @__PURE__ */ styled(
  Autocomplete.Item,
  cn(listItem, "min-h-10"),
  "Command.Item",
);
export const Separator = /* @__PURE__ */ styled(
  Autocomplete.Separator,
  listSeparator,
  "Command.Separator",
);

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Accessible name for the dialog. */
  label?: string;
  className?: string;
  /** A `Command.Root`. */
  children: ReactNode;
}

/** Shows a `Command.Root` in a modal near the top of the screen. */
export function Dialog({ open, onOpenChange, label = "Command menu", className, children }: DialogProps) {
  return (
    <BaseDialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={dialogBackdrop} />
        <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[12vh]">
          <BaseDialog.Popup
            aria-label={label}
            className={cn(dialogPopup, "max-w-xl overflow-hidden p-0", className)}
          >
            {children}
          </BaseDialog.Popup>
        </BaseDialog.Viewport>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
