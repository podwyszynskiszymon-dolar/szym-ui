"use client";

import { Input, Label } from "szym-ui";

export default function LabelDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="site-name">Site name</Label>
      <Input id="site-name" defaultValue="Northern Prints" />
    </div>
  );
}
