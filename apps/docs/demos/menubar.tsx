"use client";

import { Menubar } from "szym-ui";

export default function MenubarDemo() {
  return (
    <Menubar.Root aria-label="Editor">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item>New page <Menubar.Shortcut>N</Menubar.Shortcut></Menubar.Item>
          <Menubar.Item>Save <Menubar.Shortcut>S</Menubar.Shortcut></Menubar.Item>
          <Menubar.Separator />
          <Menubar.Item disabled>Publish</Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item>Undo <Menubar.Shortcut>Z</Menubar.Shortcut></Menubar.Item>
          <Menubar.Item>Redo <Menubar.Shortcut>Y</Menubar.Shortcut></Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>View</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.RadioGroup defaultValue="desktop">
            <Menubar.RadioItem value="desktop">Desktop</Menubar.RadioItem>
            <Menubar.RadioItem value="phone">Phone</Menubar.RadioItem>
          </Menubar.RadioGroup>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
  );
}
