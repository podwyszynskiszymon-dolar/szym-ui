"use client";

import type { ReactNode } from "react";
import { cn } from "szym-ui";
import AccordionDemo from "@/demos/accordion";
import CheckboxMixedDemo from "@/demos/checkbox-mixed";
import CommandDemo from "@/demos/command";
import DateRangeFieldDemo from "@/demos/date-range-field";
import PinInputDemo from "@/demos/pin-input";
import RangeCalendarDemo from "@/demos/range-calendar";
import RatingGroupDemo from "@/demos/rating-group";
import SelectDemo from "@/demos/select";
import SliderRangeDemo from "@/demos/slider-range";
import SwitchDemo from "@/demos/switch";
import TabsDemo from "@/demos/tabs";
import ToolbarDemo from "@/demos/toolbar";
import { ClientOnly } from "./client-only";

function Cell({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col items-center justify-center gap-8 rounded-card border border-border bg-background-alt p-6 shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Showcase() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <Cell className="min-h-[430px] xl:row-span-2">
        <ClientOnly>
          <RangeCalendarDemo />
        </ClientOnly>
        <DateRangeFieldDemo />
      </Cell>
      <Cell>
        <ToolbarDemo />
        <SliderRangeDemo />
        <SelectDemo />
      </Cell>
      <Cell className="p-4 xl:row-span-2">
        <CommandDemo />
        <CheckboxMixedDemo />
      </Cell>
      <Cell>
        <PinInputDemo />
        <RatingGroupDemo />
        <SwitchDemo />
      </Cell>
      <Cell className="xl:col-span-2">
        <AccordionDemo />
      </Cell>
      <Cell>
        <TabsDemo />
      </Cell>
    </div>
  );
}
