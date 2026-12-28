"use client";

import { Combobox } from "@base-ui/react/combobox";
import { Check, ChevronsUpDown, X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Glide } from "../../lib/motion";
import {
  fieldBox,
  groupLabel,
  listItem,
  listSeparator,
  listPopup,
  positioner,
} from "../../lib/recipes";
import { cn, mergeClass, styled } from "../../lib/utils";

export const Root = Combobox.Root;
export const Value = Combobox.Value;
export const Group = Combobox.Group;
export const Collection = Combobox.Collection;

const group = `flex min-h-input w-full items-center gap-2 px-4 text-sm outline-offset-2 outline-primary-text has-[input:focus-visible]:outline-2 ${fieldBox}`;
const bareInput =
  "min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground sm:text-sm";
const iconButton =
  "inline-flex size-6 cursor-pointer items-center justify-center rounded-mini text-muted-foreground outline-primary-text hover:text-foreground focus-visible:outline-2";

export interface InputProps extends ComponentProps<typeof Combobox.Input> {
  /** Shows a button that clears the selection. */
  clearable?: boolean;
  /** Icon or other content before the text. */
  startContent?: ReactNode;
}

export function Input({ className, clearable, startContent, ...props }: InputProps) {
  return (
    <Combobox.InputGroup className={mergeClass(group, className)}>
      {startContent}
      <Combobox.Input {...props} className={bareInput} />
      {clearable && (
        <Combobox.Clear aria-label="Clear" className={iconButton}>
          <X aria-hidden className="size-4" />
        </Combobox.Clear>
      )}
      <Combobox.Trigger aria-label="Show options" className={iconButton}>
        <ChevronsUpDown aria-hidden className="size-4" />
      </Combobox.Trigger>
    </Combobox.InputGroup>
  );
}

/** Field for `multiple` comboboxes: shows chips followed by the text input. */
export function ChipsInput({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Combobox.Input>, "children"> & { children?: ReactNode }) {
  return (
    <Combobox.InputGroup className={mergeClass(cn(group, "px-2"), className)}>
      <Combobox.Chips className="flex flex-1 flex-wrap items-center gap-1.5 py-1.5">
        {children}
        <Combobox.Input {...props} className={cn(bareInput, "h-8 min-w-24 px-2")} />
      </Combobox.Chips>
    </Combobox.InputGroup>
  );
}

export function Chip({
  className,
  children,
  removeLabel = "Remove",
  ...props
}: ComponentProps<typeof Combobox.Chip> & { removeLabel?: string }) {
  return (
    <Combobox.Chip
      {...props}
      className={mergeClass(
        "flex h-8 items-center gap-1 rounded-mini bg-muted pr-1 pl-2.5 text-sm font-medium outline-primary-text focus-visible:outline-2",
        className,
      )}
    >
      {children}
      <Combobox.ChipRemove aria-label={removeLabel} className={iconButton}>
        <X aria-hidden className="size-3.5" />
      </Combobox.ChipRemove>
    </Combobox.Chip>
  );
}

type PositionerProps = ComponentProps<typeof Combobox.Positioner>;

export interface ContentProps extends ComponentProps<typeof Combobox.Popup> {
  side?: PositionerProps["side"];
  align?: PositionerProps["align"];
  sideOffset?: PositionerProps["sideOffset"];
}

export function Content({
  className,
  side,
  align = "start",
  sideOffset = 8,
  children,
  ...props
}: ContentProps) {
  return (
    <Combobox.Portal>
      <Combobox.Positioner
        className={positioner}
        side={side}
        align={align}
        sideOffset={sideOffset}
      >
        <Combobox.Popup
          {...props}
          className={mergeClass(
            cn(
              listPopup,
              "max-h-[min(var(--available-height),24rem)] w-(--anchor-width)",
            ),
            className,
          )}
        >
          <Glide match="[data-highlighted]" cascadeItems />
          {children}
        </Combobox.Popup>
      </Combobox.Positioner>
    </Combobox.Portal>
  );
}

export const List = Combobox.List;

export function Item({
  className,
  children,
  ...props
}: ComponentProps<typeof Combobox.Item>) {
  return (
    <Combobox.Item {...props} className={mergeClass(listItem, className)}>
      <span className="flex flex-1 items-center gap-2">{children}</span>
      <Combobox.ItemIndicator>
        <Check aria-hidden className="size-4 text-primary-text" />
      </Combobox.ItemIndicator>
    </Combobox.Item>
  );
}

export const Empty = /* @__PURE__ */ styled(
  Combobox.Empty,
  "px-3 py-2 text-sm text-muted-foreground empty:p-0",
  "Combobox.Empty",
);
export const GroupLabel = /* @__PURE__ */ styled(
  Combobox.GroupLabel,
  groupLabel,
  "Combobox.GroupLabel",
);
export const Separator = /* @__PURE__ */ styled(
  Combobox.Separator,
  listSeparator,
  "Combobox.Separator",
);
