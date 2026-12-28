"use client";

import { Combobox } from "szym-ui";

const tags = ["Accessibility", "CSS", "HTML", "JavaScript", "React", "TypeScript"];

export default function ComboboxMultipleDemo() {
  return (
    <div className="w-full max-w-sm">
      <Combobox.Root items={tags} multiple defaultValue={["CSS", "React"]}>
        <Combobox.ChipsInput aria-label="Topics" placeholder="Add topic">
          <Combobox.Value>
            {(value: string[]) =>
              value.map((tag) => (
                <Combobox.Chip key={tag} removeLabel={`Remove ${tag}`}>
                  {tag}
                </Combobox.Chip>
              ))
            }
          </Combobox.Value>
        </Combobox.ChipsInput>
        <Combobox.Content>
          <Combobox.Empty>No topic matches.</Combobox.Empty>
          <Combobox.List>
            {(tag: string) => (
              <Combobox.Item key={tag} value={tag}>
                {tag}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>
    </div>
  );
}
