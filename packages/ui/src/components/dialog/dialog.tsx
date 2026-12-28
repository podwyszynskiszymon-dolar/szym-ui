"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import type { ComponentProps } from "react";
import { CascadeChildren } from "../../lib/motion";
import {
  dialogBackdrop,
  dialogDescription,
  dialogPopup,
  dialogTitle,
  dialogViewport,
  focusRing,
} from "../../lib/recipes";
import { mergeClass, styled } from "../../lib/utils";

export const Root = Dialog.Root;
export const Trigger = Dialog.Trigger;
export const Close = Dialog.Close;

export interface ContentProps extends ComponentProps<typeof Dialog.Popup> {
  /** Shows the X button in the corner. */
  showClose?: boolean;
  closeLabel?: string;
}

export function Content({
  className,
  children,
  showClose = true,
  closeLabel = "Close",
  ...props
}: ContentProps) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className={dialogBackdrop} />
      <Dialog.Viewport className={dialogViewport}>
        <Dialog.Popup {...props} className={mergeClass(dialogPopup, className)}>
          <CascadeChildren />
          {children}
          {showClose && (
            <Dialog.Close
              data-dialog-close=""
              aria-label={closeLabel}
              className={`absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-mini text-muted-foreground transition-colors hover:bg-muted hover:text-foreground ${focusRing}`}
            >
              <X aria-hidden className="size-5" />
            </Dialog.Close>
          )}
        </Dialog.Popup>
      </Dialog.Viewport>
    </Dialog.Portal>
  );
}

export const Title = /* @__PURE__ */ styled(
  Dialog.Title,
  `pr-10 ${dialogTitle}`,
  "Dialog.Title",
);
export const Description = /* @__PURE__ */ styled(
  Dialog.Description,
  dialogDescription,
  "Dialog.Description",
);
