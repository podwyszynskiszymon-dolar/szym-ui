"use client";

import { Download } from "lucide-react";
import { Button, Tooltip } from "szym-ui";

export default function TooltipDemo() {
  return (
    <Tooltip.Provider>
      <Tooltip.Root>
        <Tooltip.Trigger
          render={
            <Button variant="outline" size="icon" aria-label="Download">
              <Download aria-hidden className="size-5" />
            </Button>
          }
        />
        <Tooltip.Content>Download as PNG</Tooltip.Content>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
