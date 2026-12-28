"use client";

import { Input, Label } from "szym-ui";

export default function InputDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" autoComplete="email" placeholder="ada@example.com" />
    </div>
  );
}
