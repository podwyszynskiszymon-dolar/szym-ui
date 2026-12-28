"use client";

import { useState } from "react";
import { Checkbox, Label } from "szym-ui";

const days = ["Friday", "Saturday", "Sunday"];

export default function CheckboxMixedDemo() {
  const [selected, setSelected] = useState(["Friday"]);
  const all = selected.length === days.length;

  return (
    <div className="flex flex-col gap-3">
      <Label className="flex items-center gap-3">
        <Checkbox
          checked={all}
          indeterminate={!all && selected.length > 0}
          onCheckedChange={(checked) => setSelected(checked ? days : [])}
        />
        Whole weekend
      </Label>
      {days.map((day) => (
        <Label key={day} className="ml-9 flex items-center gap-3">
          <Checkbox
            checked={selected.includes(day)}
            onCheckedChange={(checked) =>
              setSelected((old) => (checked ? [...old, day] : old.filter((d) => d !== day)))
            }
          />
          {day}
        </Label>
      ))}
    </div>
  );
}
