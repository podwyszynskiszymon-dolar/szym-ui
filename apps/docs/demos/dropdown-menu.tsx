"use client";

import { Copy, Pencil, Share2, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button, DropdownMenu } from "szym-ui";

export default function DropdownMenuDemo() {
  const [pinned, setPinned] = useState(true);

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger render={<Button variant="outline">Post options</Button>} />
      <DropdownMenu.Content>
        <DropdownMenu.Item>
          <Pencil aria-hidden className="size-4" /> Edit
          <DropdownMenu.Shortcut>E</DropdownMenu.Shortcut>
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          <Copy aria-hidden className="size-4" /> Duplicate
          <DropdownMenu.Shortcut>D</DropdownMenu.Shortcut>
        </DropdownMenu.Item>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>
            <Share2 aria-hidden className="size-4" /> Share
          </DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent>
            <DropdownMenu.Item>Copy link</DropdownMenu.Item>
            <DropdownMenu.Item>Send by email</DropdownMenu.Item>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
        <DropdownMenu.Separator />
        <DropdownMenu.CheckboxItem checked={pinned} onCheckedChange={setPinned}>
          Pin to top
        </DropdownMenu.CheckboxItem>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="destructive">
          <Trash2 aria-hidden className="size-4" /> Delete
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
