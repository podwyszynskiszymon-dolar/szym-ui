"use client";

import { Button, Dialog, Input, Label } from "szym-ui";

export default function DialogDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>Edit profile</Button>} />
      <Dialog.Content>
        <Dialog.Title>Edit profile</Dialog.Title>
        <Dialog.Description>Your name appears next to your posts.</Dialog.Description>
        <div className="mt-6 flex flex-col gap-2">
          <Label htmlFor="display-name">Display name</Label>
          <Input id="display-name" defaultValue="Ada Nowak" />
        </div>
        <div className="mt-6 flex justify-end">
          <Dialog.Close render={<Button size="sm">Save profile</Button>} />
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}
