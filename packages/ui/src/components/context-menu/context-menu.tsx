"use client";

import { ContextMenu } from "@base-ui/react/context-menu";
import type { ComponentProps } from "react";
import { menuPopup, positioner } from "../../lib/recipes";
import { mergeClass, styled } from "../../lib/utils";

export const Root = ContextMenu.Root;
export const Trigger = /* @__PURE__ */ styled(
  ContextMenu.Trigger,
  "select-none",
  "ContextMenu.Trigger",
);

export function Content({ className, ...props }: ComponentProps<typeof ContextMenu.Popup>) {
  return (
    <ContextMenu.Portal>
      <ContextMenu.Positioner className={positioner}>
        <ContextMenu.Popup {...props} className={mergeClass(menuPopup, className)} />
      </ContextMenu.Positioner>
    </ContextMenu.Portal>
  );
}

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
} from "../../lib/menu";
