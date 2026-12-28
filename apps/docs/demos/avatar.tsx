"use client";

import { Avatar } from "szym-ui";

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar.Root>
        <Avatar.Image src="/szym-ui/avatar.svg" alt="Ada Nowak" />
        <Avatar.Fallback>AN</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root>
        <Avatar.Fallback>JK</Avatar.Fallback>
      </Avatar.Root>
    </div>
  );
}
