"use client";

import { useState } from "react";
import { Button, Command } from "szym-ui";

const commands = ["Publish changes", "Invite someone", "Open settings"];

export default function CommandDialogDemo() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState("");

  return (
    <div className="flex flex-col items-center gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>Open commands</Button>
      <p className="h-5 text-sm text-muted-foreground">{last && `Ran “${last}”`}</p>
      <Command.Dialog open={open} onOpenChange={setOpen}>
        <Command.Root items={commands}>
          <Command.Input aria-label="Search commands" placeholder="Search commands" />
          <Command.Empty>No command matches.</Command.Empty>
          <Command.List>
            {(name: string) => (
              <Command.Item
                key={name}
                value={name}
                onClick={() => {
                  setLast(name);
                  setOpen(false);
                }}
              >
                {name}
              </Command.Item>
            )}
          </Command.List>
        </Command.Root>
      </Command.Dialog>
    </div>
  );
}
