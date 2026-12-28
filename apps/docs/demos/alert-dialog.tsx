"use client";

import { Trash2 } from "lucide-react";
import { AlertDialog, Button } from "szym-ui";

export default function AlertDialogDemo() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={<Button variant="outline">Delete album</Button>} />
      <AlertDialog.Content>
        <AlertDialog.Title>Delete “Tatra hikes”?</AlertDialog.Title>
        <AlertDialog.Description>
          This removes the album and its 48 photos. You can&apos;t undo it.
        </AlertDialog.Description>
        <AlertDialog.Footer>
          <AlertDialog.Cancel>Keep album</AlertDialog.Cancel>
          <AlertDialog.Action variant="destructive">
            <Trash2 aria-hidden className="size-4" /> Delete album
          </AlertDialog.Action>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}
