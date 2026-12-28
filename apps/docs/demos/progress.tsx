"use client";

import { useEffect, useState } from "react";
import { Progress } from "szym-ui";

export default function ProgressDemo() {
  const [value, setValue] = useState(20);

  useEffect(() => {
    const timer = setTimeout(() => setValue(66), 600);
    return () => clearTimeout(timer);
  }, []);

  return <Progress label="Uploading photos" value={value} showValue className="max-w-xs" />;
}
