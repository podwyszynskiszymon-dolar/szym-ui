"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Star } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { cn, mergeClass } from "../../lib/utils";

export type RatingGroupProps = Omit<
  ComponentProps<typeof RadioGroup<number>>,
  "children" | "value" | "defaultValue" | "onValueChange"
> & {
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number) => void;
  /** Number of stars. */
  max?: number;
  /** Accessible name for a star. */
  getItemLabel?: (value: number, max: number) => string;
};

export function RatingGroup({
  className,
  value,
  defaultValue = null,
  onValueChange,
  max = 5,
  getItemLabel = (item, total) => `${item} of ${total} stars`,
  ...props
}: RatingGroupProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [hovered, setHovered] = useState<number | null>(null);
  // Changes on every pick, so the stars remount and replay the pop.
  const [picks, setPicks] = useState(0);
  const current = value === undefined ? internal : value;
  const interactive = !props.disabled && !props.readOnly;
  const shown = (interactive ? hovered : null) ?? current ?? 0;

  return (
    <RadioGroup<number | null>
      {...(props as object)}
      value={current}
      onValueChange={(next) => {
        if (next === null) return;
        setInternal(next);
        setPicks((count) => count + 1);
        onValueChange?.(next);
      }}
      onMouseLeave={() => setHovered(null)}
      className={mergeClass("flex w-fit gap-1 data-disabled:opacity-50", className)}
    >
      {Array.from({ length: max }, (_, index) => {
        const item = index + 1;
        const popping = picks > 0 && current !== null && item <= current;
        return (
          <Radio.Root
            key={item}
            value={item}
            aria-label={getItemLabel(item, max)}
            onMouseEnter={() => setHovered(item)}
            className={cn(
              "inline-flex rounded-mini p-0.5 outline-primary-text transition-transform focus-visible:outline-2 motion-reduce:transition-none",
              interactive && "cursor-pointer active:scale-90",
            )}
          >
            <Star
              key={popping ? picks : 0}
              aria-hidden
              style={popping ? { animationDelay: `${index * 45}ms` } : undefined}
              className={cn(
                "size-7 transition-colors motion-reduce:animate-none motion-reduce:transition-none",
                popping && "animate-pop",
                item <= shown
                  ? "fill-rating text-rating"
                  : "fill-transparent text-border-input-hover",
              )}
            />
          </Radio.Root>
        );
      })}
    </RadioGroup>
  );
}
