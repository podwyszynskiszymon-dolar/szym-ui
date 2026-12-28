"use client";

import { useState } from "react";
import { PinInput } from "szym-ui";

const messages = {
  typing: "Try 123456, or any wrong code",
  right: "Code accepted",
  wrong: "That code doesn't match",
};

export default function PinInputDemo() {
  const [status, setStatus] = useState<keyof typeof messages>("typing");
  return (
    <div className="flex flex-col items-center gap-3">
      <PinInput
        aria-label="Verification code"
        length={6}
        groupSize={3}
        invalid={status === "wrong"}
        onValueChange={() => setStatus("typing")}
        onValueComplete={(code) => setStatus(code === "123456" ? "right" : "wrong")}
      />
      <p role="status" className={status === "wrong" ? "field-error" : "text-sm text-muted-foreground"}>
        {messages[status]}
      </p>
    </div>
  );
}
