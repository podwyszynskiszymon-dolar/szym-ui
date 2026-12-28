import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  Calendar, DateField, DatePicker, DateRangeField, DateRangePicker, parseDate, parseTime,
  RangeCalendar, TimeField, TimeRangeField, type DateValue, type RangeValue,
} from "../src";
import { expectAccessible } from "./axe";

const d = parseDate;
const day = (n: number) =>
  screen.getAllByRole("button").find((el) => el.closest("td") && el.textContent === String(n))!;

describe("Calendar", () => {
  it("selects by click and moves with arrow keys", async () => {
    const onChange = vi.fn();
    render(<Calendar aria-label="Day" defaultValue={d("2026-05-10")} onValueChange={(v) => onChange(String(v))} />);
    await userEvent.click(day(15));
    expect(onChange).toHaveBeenLastCalledWith("2026-05-15");
    await userEvent.keyboard("{ArrowRight}{Enter}");
    expect(onChange).toHaveBeenLastCalledWith("2026-05-16");
    await expectAccessible();
  });
  it("shows several months and blocks unavailable days", async () => {
    const onChange = vi.fn();
    render(<Calendar aria-label="Day" numberOfMonths={2} defaultFocusedValue={d("2026-05-10")} isDateUnavailable={(v) => v.day === 12} onValueChange={onChange} />);
    expect(screen.getAllByRole("grid")).toHaveLength(2);
    await userEvent.click(day(12));
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("RangeCalendar", () => {
  it("selects a range", async () => {
    const onChange = vi.fn();
    render(<RangeCalendar aria-label="Trip" defaultFocusedValue={d("2026-05-10")} onValueChange={(v) => onChange(String(v?.start), String(v?.end))} />);
    await userEvent.click(day(10));
    await userEvent.click(day(14));
    expect(onChange).toHaveBeenLastCalledWith("2026-05-10", "2026-05-14");
    await expectAccessible();
  });
});

describe("DateField and TimeField", () => {
  it("edit by keyboard", async () => {
    const onChange = vi.fn();
    render(<><DateField label="Born" defaultValue={d("2026-05-10")} onValueChange={(v) => onChange(String(v))} /><TimeField label="Alarm" defaultValue={parseTime("08:30")} onValueChange={(v) => onChange(String(v))} /></>);
    const date = screen.getByRole("group", { name: "Born" });
    within(date).getByRole("spinbutton", { name: /day/ }).focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(onChange).toHaveBeenLastCalledWith("2026-05-11");
    within(screen.getByRole("group", { name: "Alarm" })).getByRole("spinbutton", { name: /minute/ }).focus();
    await userEvent.keyboard("{ArrowUp}");
    expect(onChange).toHaveBeenLastCalledWith("08:31:00");
    await expectAccessible();
  });
  it("uses plain spaces so prerendered text matches the browser", () => {
    const { container } = render(<TimeField label="Alarm" hourCycle={12} defaultValue={parseTime("08:30")} />);
    expect(container).toHaveTextContent("AM");
    expect(container.textContent).not.toMatch(/[\u00a0\u202f]/);
  });
  it("shows errors", () => {
    render(<DateField label="Due" invalid errorMessage="Too late" />);
    expect(screen.getByText("Too late")).toBeInTheDocument();
  });
});

describe("DateRangeField and TimeRangeField", () => {
  it("flags an end before the start", async () => {
    render(<DateRangeField label="Trip" defaultValue={{ start: d("2026-05-10"), end: d("2026-05-10") }} />);
    within(screen.getByRole("group", { name: /End date/ })).getByRole("spinbutton", { name: /day/ }).focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(await screen.findByText("The end can't be before the start.")).toBeInTheDocument();
    await expectAccessible();
  });
  it("keeps the other end when one is cleared in a controlled field", async () => {
    const seen: (RangeValue<DateValue> | null)[] = [];
    function Demo() {
      const [value, setValue] = useState<RangeValue<DateValue> | null>({ start: d("2026-05-10"), end: d("2026-05-12") });
      return <><DateRangeField label="Trip" value={value} onValueChange={(v) => { seen.push(v); setValue(v); }} /><button onClick={() => setValue({ start: d("2030-01-01"), end: d("2030-01-02") })}>Set</button></>;
    }
    render(<Demo />);
    const end = screen.getByRole("group", { name: /End date/ });
    for (const s of within(end).getAllByRole("spinbutton")) {
      s.focus();
      await userEvent.keyboard("{Backspace}{Backspace}{Backspace}{Backspace}");
    }
    await waitFor(() => expect(seen.at(-1)).toBeNull());
    expect(screen.getByRole("group", { name: /Start date/ })).toHaveTextContent("10");
    await userEvent.click(screen.getByText("Set"));
    expect(screen.getByRole("group", { name: /Start date/ })).toHaveTextContent("2030");
  });
  it("submits both times", () => {
    const { container } = render(<form><TimeRangeField label="Open" startName="from" endName="to" defaultValue={{ start: parseTime("09:00"), end: parseTime("17:00") }} /></form>);
    const data = new FormData(container.querySelector("form")!);
    expect([data.get("from"), data.get("to")]).toEqual(["09:00:00", "17:00:00"]);
  });
});

describe("DatePicker", () => {
  it("focuses the selected day, picks and closes", async () => {
    const onChange = vi.fn();
    render(<DatePicker label="Day" defaultValue={d("2026-05-10")} onValueChange={(v) => onChange(String(v))} />);
    await expectAccessible();
    await userEvent.click(screen.getByRole("button", { name: /Choose date/ }));
    await screen.findByRole("grid");
    await waitFor(() => expect(day(10)).toHaveFocus());
    await expectAccessible(screen.getByRole("dialog"));
    await userEvent.click(day(20));
    expect(onChange).toHaveBeenLastCalledWith("2026-05-20");
    await waitFor(() => expect(screen.queryByRole("grid")).not.toBeInTheDocument());
    expect(screen.getByRole("group", { name: "Day" })).toHaveTextContent("20");
  });
  it("adds a time when the field needs one", async () => {
    const onChange = vi.fn();
    render(<DatePicker label="Start" granularity="minute" onValueChange={(v) => onChange(String(v))} />);
    await userEvent.click(screen.getByRole("button", { name: /Choose date/ }));
    await screen.findByRole("grid");
    await userEvent.click(day(15));
    expect(onChange.mock.lastCall![0]).toMatch(/-15T00:00:00$/);
  });
});

describe("DateRangePicker", () => {
  it("fills both ends", async () => {
    const onChange = vi.fn();
    render(<DateRangePicker label="Trip" defaultValue={{ start: d("2026-05-01"), end: d("2026-05-03") }} onValueChange={(v) => onChange(String(v?.start), String(v?.end))} />);
    await userEvent.click(screen.getByRole("button", { name: /Choose dates/ }));
    await screen.findByRole("grid");
    await userEvent.click(day(10));
    await userEvent.click(day(14));
    expect(onChange).toHaveBeenLastCalledWith("2026-05-10", "2026-05-14");
    await waitFor(() => expect(screen.queryByRole("grid")).not.toBeInTheDocument());
    expect(screen.getByRole("group", { name: /End date/ })).toHaveTextContent("14");
    await expectAccessible();
  });
});
