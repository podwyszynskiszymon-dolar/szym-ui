"use client";

import { Menu } from "@base-ui/react/menu";
import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { Check, ChevronRight } from "lucide-react";
import type { ComponentProps } from "react";
import { Glide } from "./motion";
import { groupLabel, listItem, listSeparator, menuPopup, positioner } from "./recipes";
import { cn, mergeClass, styled } from "./utils";

// Parts shared by DropdownMenu, ContextMenu and Menubar.

type PositionerProps = ComponentProps<typeof Menu.Positioner>;

export interface MenuContentProps extends ComponentProps<typeof Menu.Popup> {
  side?: PositionerProps["side"];
  align?: PositionerProps["align"];
  sideOffset?: PositionerProps["sideOffset"];
  alignOffset?: PositionerProps["alignOffset"];
}

export function Content({
  className,
  side,
  align = "start",
  sideOffset = 8,
  alignOffset,
  children,
  ...props
}: MenuContentProps) {
  return (
    <Menu.Portal>
      <Menu.Positioner
        className={positioner}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
      >
        <Menu.Popup {...props} className={mergeClass(menuPopup, className)}>
          <Glide match="[data-highlighted]" cascadeItems />
          {children}
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  );
}

export function SubContent(props: MenuContentProps) {
  return <Content side="right" sideOffset={4} alignOffset={-5} {...props} />;
}

export interface MenuItemProps extends ComponentProps<typeof Menu.Item> {
  variant?: "default" | "destructive";
}

export function Item({ className, variant = "default", ...props }: MenuItemProps) {
  return (
    <Menu.Item
      {...props}
      className={mergeClass(
        cn(listItem, variant === "destructive" && "text-destructive"),
        className,
      )}
    />
  );
}

export const LinkItem = /* @__PURE__ */ styled(Menu.LinkItem, listItem, "Menu.LinkItem");
export const Group = Menu.Group;
export const GroupLabel = /* @__PURE__ */ styled(
  Menu.GroupLabel,
  groupLabel,
  "Menu.GroupLabel",
);
export const Separator = /* @__PURE__ */ styled(
  BaseSeparator,
  listSeparator,
  "Menu.Separator",
);
export const RadioGroup = Menu.RadioGroup;

export function CheckboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Menu.CheckboxItem>) {
  return (
    <Menu.CheckboxItem {...props} className={mergeClass(cn(listItem, "pr-9"), className)}>
      {children}
      <Menu.CheckboxItemIndicator className="absolute right-3">
        <Check aria-hidden className="size-4" />
      </Menu.CheckboxItemIndicator>
    </Menu.CheckboxItem>
  );
}

export function RadioItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Menu.RadioItem>) {
  return (
    <Menu.RadioItem {...props} className={mergeClass(cn(listItem, "pr-9"), className)}>
      {children}
      <Menu.RadioItemIndicator className="absolute right-3">
        <span aria-hidden className="block size-2 rounded-leaf bg-primary-text" />
      </Menu.RadioItemIndicator>
    </Menu.RadioItem>
  );
}

export const Sub = Menu.SubmenuRoot;

export function SubTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof Menu.SubmenuTrigger>) {
  return (
    <Menu.SubmenuTrigger
      {...props}
      className={mergeClass(cn(listItem, "data-popup-open:not-data-highlighted:bg-highlight"), className)}
    >
      {children}
      <ChevronRight aria-hidden className="ml-auto size-4 text-muted-foreground" />
    </Menu.SubmenuTrigger>
  );
}

/** Shows a keyboard hint. It does not register the shortcut. */
export function Shortcut({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      {...props}
      className={cn(
        "ml-auto pl-6 font-mono text-xs tracking-wide text-muted-foreground",
        className,
      )}
    />
  );
}
