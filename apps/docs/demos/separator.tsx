"use client";

import { Separator } from "szym-ui";

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-xs text-sm">
      <p className="font-semibold">Northern Prints</p>
      <p className="text-foreground-alt">Hand-pulled screen prints</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4">
        <span>Shop</span>
        <Separator orientation="vertical" />
        <span>Journal</span>
        <Separator orientation="vertical" />
        <span>Contact</span>
      </div>
    </div>
  );
}
