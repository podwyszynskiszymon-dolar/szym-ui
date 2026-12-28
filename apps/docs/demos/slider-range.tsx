"use client";

import { useState } from "react";
import { Slider } from "szym-ui";

export default function SliderRangeDemo() {
  const [price, setPrice] = useState([40, 120]);
  return (
    <div className="w-full max-w-xs">
      <Slider
        value={price}
        onValueChange={(value) => setPrice(value)}
        max={200}
        step={10}
        thumbLabels={["Lowest price", "Highest price"]}
      />
      <p className="mt-3 text-sm tabular-nums text-muted-foreground">
        {price[0]} zł to {price[1]} zł
      </p>
    </div>
  );
}
