"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Menubar } from "@base-ui/react/menubar";
import { styled } from "../../lib/utils";

export const Root = /* @__PURE__ */ styled(
  Menubar,
  "inline-flex h-input w-fit items-center gap-1 rounded-card-sm border border-border bg-background-alt px-1 shadow-mini",
  "Menubar.Root",
);
export const Menu = BaseMenu.Root;
export const Trigger = /* @__PURE__ */ styled(
  BaseMenu.Trigger,
  "inline-flex h-10 cursor-default select-none items-center rounded-item px-3 text-sm font-medium text-foreground outline-primary-text hover:bg-muted focus-visible:bg-muted focus-visible:outline-2 data-popup-open:bg-muted data-disabled:opacity-50",
  "Menubar.Trigger",
);

export {
  CheckboxItem,
  Group,
  GroupLabel,
  Item,
  LinkItem,
  RadioGroup,
  RadioItem,
  Separator,
  Shortcut,
  Sub,
  SubContent,
  SubTrigger,
  Content,
} from "../../lib/menu";
