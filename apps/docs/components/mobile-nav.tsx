"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { Button, Dialog } from "szym-ui";
import { NavLinks } from "./nav-links";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        render={
          <Button variant="ghost" size="icon" aria-label="Open menu" className="-ml-2 lg:hidden">
            <Menu aria-hidden className="size-5" />
          </Button>
        }
      />
      <Dialog.Content className="p-0">
        <Dialog.Title className="p-5 pb-3">Menu</Dialog.Title>
        <div className="max-h-[70vh] overflow-y-auto px-3 pb-5">
          <NavLinks onNavigate={() => setOpen(false)} />
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}
