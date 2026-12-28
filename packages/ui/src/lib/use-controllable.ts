import { useState } from "react";

/** State that follows `value` when it is given and manages itself otherwise. */
export function useControllable<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (value: T) => void,
): [T, (value: T) => void] {
  const [internal, setInternal] = useState(defaultValue);
  return [
    value === undefined ? internal : value,
    (next) => {
      setInternal(next);
      onChange?.(next);
    },
  ];
}
