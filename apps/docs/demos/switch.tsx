"use client";

import { Label, Switch } from "szym-ui";

export default function SwitchDemo() {
  return (
    <Label className="flex cursor-pointer items-center gap-3">
      <Switch defaultChecked />
      Show my email on the site
    </Label>
  );
}
