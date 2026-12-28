"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import type { ComponentProps } from "react";
import { CascadeChildren } from "../../lib/motion";
import {
  buttonVariants,
  dialogBackdrop,
  dialogDescription,
  dialogPopup,
  dialogTitle,
  dialogViewport,
  type ButtonVariants,
} from "../../lib/recipes";
import { cn, mergeClass, styled } from "../../lib/utils";

export const Root = AlertDialog.Root;
export const Trigger = AlertDialog.Trigger;

export function Content({ className, children, ...props }: ComponentProps<typeof AlertDialog.Popup>) {
  return (
    <AlertDialog.Portal>
      <AlertDialog.Backdrop className={dialogBackdrop} />
      <AlertDialog.Viewport className={dialogViewport}>
        <AlertDialog.Popup {...props} className={mergeClass(dialogPopup, className)}>
          <CascadeChildren />
          {children}
        </AlertDialog.Popup>
      </AlertDialog.Viewport>
    </AlertDialog.Portal>
  );
}

export const Title = /* @__PURE__ */ styled(
  AlertDialog.Title,
  dialogTitle,
  "AlertDialog.Title",
);
export const Description = /* @__PURE__ */ styled(
  AlertDialog.Description,
  dialogDescription,
  "AlertDialog.Description",
);

export function Footer({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn("mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
    />
  );
}

type ActionProps = ComponentProps<typeof AlertDialog.Close> & ButtonVariants;

/** Dismisses the dialog without acting. */
export function Cancel({ className, variant = "secondary", size = "sm", ...props }: ActionProps) {
  return (
    <AlertDialog.Close
      {...props}
      className={mergeClass(buttonVariants({ variant, size }), className)}
    />
  );
}

/** Confirms, then closes. Use `onClick` for the work. */
export function Action({ className, variant = "primary", size = "sm", ...props }: ActionProps) {
  return (
    <AlertDialog.Close
      {...props}
      className={mergeClass(buttonVariants({ variant, size }), className)}
    />
  );
}
