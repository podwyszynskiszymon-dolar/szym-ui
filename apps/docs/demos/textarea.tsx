"use client";

import { Label, Textarea } from "szym-ui";

export default function TextareaDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="message">Message</Label>
      <Textarea id="message" placeholder="Tell me about your project" />
    </div>
  );
}
