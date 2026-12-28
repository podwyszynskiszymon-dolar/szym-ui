"use client";

import { Command } from "szym-ui";

const groups = [
  { value: "Create", items: ["New page", "New post", "Upload image"] },
  { value: "Site", items: ["Publish changes", "View statistics", "Edit menu"] },
];

export default function CommandDemo() {
  return (
    <Command.Root items={groups} className="max-w-md border border-border shadow-card">
      <Command.Input aria-label="Search commands" placeholder="Search commands" />
      <Command.Empty>No command matches.</Command.Empty>
      <Command.List>
        {(group: (typeof groups)[number]) => (
          <Command.Group key={group.value} items={group.items}>
            <Command.GroupLabel>{group.value}</Command.GroupLabel>
            <Command.Collection>
              {(name: string) => (
                <Command.Item key={name} value={name}>
                  {name}
                </Command.Item>
              )}
            </Command.Collection>
          </Command.Group>
        )}
      </Command.List>
    </Command.Root>
  );
}
