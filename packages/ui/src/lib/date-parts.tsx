"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import {
  Button,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  CalendarHeading,
  DateInput,
  DateSegment,
} from "react-aria-components";
import { buttonVariants, fieldBox } from "./recipes";
import { cn } from "./utils";

const navButton = cn(buttonVariants({ variant: "ghost", size: "icon" }), "active:scale-[0.98]");

/** Header and month grids shared by Calendar and RangeCalendar. */
export function CalendarBody({ months, range }: { months: number; range?: boolean }) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row">
      {Array.from({ length: months }, (_, index) => (
        <div key={index} className="flex-1">
          <div className="mb-4 flex h-10 items-center justify-between">
            {index === 0 ? (
              <Button slot="previous" className={navButton}>
                <ChevronLeft aria-hidden className="size-5" />
              </Button>
            ) : (
              <span className="size-10" />
            )}
            <CalendarHeading
              offset={{ months: index }}
              className="text-[15px] font-medium first-letter:uppercase"
            />
            {index === months - 1 ? (
              <Button slot="next" className={navButton}>
                <ChevronRight aria-hidden className="size-5" />
              </Button>
            ) : (
              <span className="size-10" />
            )}
          </div>
          <CalendarGrid
            offset={{ months: index }}
            weekdayStyle="short"
            className="w-full border-separate border-spacing-x-0 border-spacing-y-1"
          >
            <CalendarGridHeader>
              {(day) => (
                <CalendarHeaderCell className="pb-1 text-xs font-normal text-muted-foreground">
                  {day}
                </CalendarHeaderCell>
              )}
            </CalendarGridHeader>
            <CalendarGridBody>
              {(date) => (
                <CalendarCell
                  date={date}
                  className={cn(
                    "relative mx-auto flex size-10 cursor-pointer items-center justify-center rounded-input border border-transparent text-sm font-medium tabular-nums outline-offset-2 outline-primary-text data-hovered:border-primary-text data-focus-visible:z-10 data-focus-visible:outline-2 data-outside-month:hidden data-disabled:cursor-default data-disabled:text-muted-foreground data-disabled:opacity-50 data-unavailable:cursor-default data-unavailable:text-muted-foreground data-unavailable:line-through",
                    range
                      ? "data-selected:w-full data-selected:rounded-none data-selected:bg-highlight data-selection-start:rounded-[var(--radius-base)_0_0_var(--radius-tight)] data-selection-start:bg-primary data-selection-start:text-primary-foreground data-selection-end:rounded-[0_var(--radius-tight)_var(--radius-base)_0] data-selection-start:data-selection-end:rounded-input data-selection-end:bg-primary data-selection-end:text-primary-foreground"
                      : "data-selected:bg-primary data-selected:text-primary-foreground",
                  )}
                >
                  {({ formattedDate, isToday }) => (
                    <>
                      {formattedDate}
                      {isToday && (
                        <span
                          aria-hidden
                          className="absolute bottom-1 size-1 rounded-leaf bg-current"
                        />
                      )}
                    </>
                  )}
                </CalendarCell>
              )}
            </CalendarGridBody>
          </CalendarGrid>
        </div>
      ))}
    </div>
  );
}

export const calendarBox =
  "w-fit max-w-full rounded-card border border-border bg-background-alt p-5 text-foreground shadow-card";

export const fieldRoot = "group/field flex w-full flex-col gap-1.5";
export const fieldLabel = "w-fit text-sm font-medium text-foreground";
export const fieldHint = "text-sm text-muted-foreground";
export const fieldError = "field-error";
export const fieldShell = `flex h-input w-full items-center px-3 text-sm tabular-nums outline-offset-2 outline-primary-text focus-within:border-border-input-hover has-data-focused:outline-2 group-data-invalid/field:border-destructive group-data-disabled/field:cursor-not-allowed group-data-disabled/field:opacity-50 ${fieldBox}`;

/** Editable date or time segments, such as mm / dd / yyyy. */
export function Segments() {
  return (
    <DateInput className="flex items-center whitespace-nowrap">
      {(segment) => (
        <DateSegment
          segment={segment}
          className="rounded-mini px-1 py-1 caret-transparent outline-none data-focused:bg-highlight data-placeholder:text-muted-foreground data-[type=literal]:px-0.5 data-[type=literal]:text-muted-foreground"
        >
          {/* Node and browsers put different spaces before AM/PM, which breaks hydration. */}
          {({ text }) => text.replace(/[\u00a0\u202f]/g, " ")}
        </DateSegment>
      )}
    </DateInput>
  );
}

export interface FieldText {
  /** Visible label. Without one, pass `aria-label`. */
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: ReactNode;
}
