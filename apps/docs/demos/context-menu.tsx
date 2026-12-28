"use client";

import { Trash2 } from "lucide-react";
import { ContextMenu } from "szym-ui";

export default function ContextMenuDemo() {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger className="flex h-44 w-full max-w-xs items-center justify-center rounded-card border-2 border-dashed border-border-input text-sm font-medium text-muted-foreground">
        Right click here
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item>
          Rename <ContextMenu.Shortcut>F2</ContextMenu.Shortcut>
        </ContextMenu.Item>
        <ContextMenu.Item>Duplicate</ContextMenu.Item>
        <ContextMenu.Sub>
          <ContextMenu.SubTrigger>Move to</ContextMenu.SubTrigger>
          <ContextMenu.SubContent>
            <ContextMenu.Item>Drafts</ContextMenu.Item>
            <ContextMenu.Item>Archive</ContextMenu.Item>
          </ContextMenu.SubContent>
        </ContextMenu.Sub>
        <ContextMenu.Separator />
        <ContextMenu.Item variant="destructive">
          <Trash2 aria-hidden className="size-4" /> Delete
        </ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
}
