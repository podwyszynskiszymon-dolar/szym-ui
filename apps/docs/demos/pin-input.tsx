"use client";

import { useState } from "react";
import { PinInput } from "szym-ui";

export default function PinInputDemo() {
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <PinInput
        aria-label="Verification code"
        length={6}
        groupSize={3}
        onValueChange={() => setDone(false)}
        onValueComplete={() => setDone(true)}
      />
      <p className="text-sm text-muted-foreground">{done ? "Code complete" : "Type or paste 6 digits"}</p>
    </div>
  );
}
