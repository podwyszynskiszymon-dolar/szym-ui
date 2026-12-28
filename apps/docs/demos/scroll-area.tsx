"use client";

import { ScrollArea } from "szym-ui";

const releases = Array.from({ length: 24 }, (_, index) => `Version 1.${24 - index}`);

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-56 w-full max-w-xs rounded-card border border-border shadow-card">
      <ul className="p-4 text-sm">
        {releases.map((release) => (
          <li key={release} className="border-b border-border py-2.5 last:border-0">
            {release}
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}
