"use client";

import { Button, Input, Label, Popover } from "szym-ui";

export default function PopoverDemo() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button variant="outline">Resize image</Button>} />
      <Popover.Content className="w-72">
        <Popover.Title>Resize image</Popover.Title>
        <Popover.Description>Sizes are in pixels.</Popover.Description>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-2">
            <Label htmlFor="width">Width</Label>
            <Input id="width" inputMode="numeric" defaultValue="1200" className="h-input-sm" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="height">Height</Label>
            <Input id="height" inputMode="numeric" defaultValue="800" className="h-input-sm" />
          </div>
        </div>
        <Popover.Close render={<Button size="sm" className="mt-4 w-full">Resize</Button>} />
      </Popover.Content>
    </Popover.Root>
  );
}
