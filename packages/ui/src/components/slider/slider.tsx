"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { ComponentProps } from "react";
import { mergeClass } from "../../lib/utils";

export type SliderProps<Value extends number | readonly number[] = number | readonly number[]> =
  Omit<ComponentProps<typeof BaseSlider.Root<Value>>, "children"> & {
    /** Accessible name for each thumb. Pass two for a range. */
    thumbLabels?: string[];
  };

export function Slider<Value extends number | readonly number[]>({
  className,
  thumbLabels,
  "aria-label": ariaLabel,
  ...props
}: SliderProps<Value>) {
  const value = props.value ?? props.defaultValue;
  const count = Array.isArray(value) ? value.length : 1;

  return (
    <BaseSlider.Root
      {...props}
      aria-label={ariaLabel}
      className={mergeClass("data-[orientation=horizontal]:w-full", className)}
    >
      <BaseSlider.Control className="flex cursor-pointer touch-none select-none items-center data-[orientation=horizontal]:h-7 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-52 data-[orientation=vertical]:w-7 data-[orientation=vertical]:flex-col data-disabled:cursor-not-allowed data-disabled:opacity-50">
        <BaseSlider.Track className="relative rounded-full bg-track data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2">
          <BaseSlider.Indicator className="rounded-full bg-primary" />
          {Array.from({ length: count }, (_, index) => (
            <BaseSlider.Thumb
              key={index}
              index={index}
              aria-label={thumbLabels?.[index] ?? ariaLabel}
              className="size-[25px] rounded-full border border-border-input bg-thumb shadow outline-offset-2 outline-primary transition-[scale,border-color] hover:border-border-input-hover data-dragging:scale-95 has-[:focus-visible]:outline-2 motion-reduce:transition-none"
            />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
