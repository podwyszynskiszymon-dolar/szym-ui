"use client";

import { LinkPreview } from "szym-ui";

export default function LinkPreviewDemo() {
  return (
    <p className="text-foreground-alt">
      Built on{" "}
      <LinkPreview.Root>
        <LinkPreview.Trigger href="https://base-ui.com" className="font-medium text-primary-text underline">
          Base UI
        </LinkPreview.Trigger>
        <LinkPreview.Content>
          <p className="font-semibold">Base UI</p>
          <p className="mt-1 text-sm text-foreground-alt">
            Unstyled React components that handle focus, keyboard control and screen readers.
          </p>
        </LinkPreview.Content>
      </LinkPreview.Root>
      , without its own styles.
    </p>
  );
}
