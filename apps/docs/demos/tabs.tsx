"use client";

import { Tabs } from "szym-ui";

export default function TabsDemo() {
  return (
    <Tabs.Root defaultValue="shipping" className="w-full max-w-sm rounded-card border border-border p-3 shadow-card">
      <Tabs.List aria-label="Order details">
        <Tabs.Trigger value="shipping">Shipping</Tabs.Trigger>
        <Tabs.Trigger value="returns">Returns</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="shipping" className="p-3 text-sm text-foreground-alt">
        Prints leave the studio within five working days, rolled in a tube.
      </Tabs.Content>
      <Tabs.Content value="returns" className="p-3 text-sm text-foreground-alt">
        Send a print back within 30 days if it is still in its sleeve.
      </Tabs.Content>
    </Tabs.Root>
  );
}
