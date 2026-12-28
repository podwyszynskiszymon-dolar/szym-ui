"use client";

import { Select } from "szym-ui";

const themes = [
  { value: "system", label: "Match my device" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

export default function SelectDemo() {
  return (
    <div className="w-full max-w-xs">
      <Select.Root items={themes}>
        <Select.Trigger aria-label="Theme">
          <Select.Value placeholder="Choose a theme" />
        </Select.Trigger>
        <Select.Content>
          {themes.map((theme) => (
            <Select.Item key={theme.value} value={theme.value}>
              {theme.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
    </div>
  );
}
