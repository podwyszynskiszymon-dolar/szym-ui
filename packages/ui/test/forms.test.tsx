import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  Button, Checkbox, Combobox, Input, Label, PinInput, RadioGroup, RatingGroup,
  Select, Slider, Switch, Textarea, Toggle, ToggleGroup,
} from "../src";
import { expectAccessible } from "./axe";

describe("Button", () => {
  it("clicks, merges classes and forwards refs", async () => {
    const onClick = vi.fn();
    const ref = { current: null as HTMLElement | null };
    render(<Button ref={ref as never} className="h-20" onClick={onClick}>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
    expect(button).toHaveClass("h-20");
    expect(button).not.toHaveClass("h-input");
    expect(ref.current).toBe(button);
    await expectAccessible();
  });
  it("ignores clicks when disabled", async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole("button"), { pointerEventsCheck: 0 });
    expect(onClick).not.toHaveBeenCalled();
  });
  it("renders as a link", () => {
    render(<Button nativeButton={false} render={<a href="/docs">Docs</a>} />);
    expect(screen.getByText("Docs")).toHaveAttribute("href", "/docs");
  });
});

describe("Input, Textarea and Label", () => {
  it("associates labels and accepts text", async () => {
    render(<><Label htmlFor="a">Name</Label><Input id="a" /><Label htmlFor="b">Bio</Label><Textarea id="b" /></>);
    await userEvent.type(screen.getByLabelText("Name"), "Ada");
    await userEvent.type(screen.getByLabelText("Bio"), "Hi");
    expect(screen.getByLabelText("Name")).toHaveValue("Ada");
    expect(screen.getByLabelText("Bio")).toHaveValue("Hi");
    await expectAccessible();
  });
});

describe("Checkbox", () => {
  it("toggles by click, label and keyboard", async () => {
    const onChange = vi.fn();
    render(<Label><Checkbox onCheckedChange={(v) => onChange(v)} /> Terms</Label>);
    const box = screen.getByRole("checkbox", { name: "Terms" });
    await userEvent.click(screen.getByText("Terms"));
    expect(box).toBeChecked();
    box.focus();
    await userEvent.keyboard(" ");
    expect(box).not.toBeChecked();
    expect(onChange.mock.calls).toEqual([[true], [false]]);
    await expectAccessible();
  });
  it("reports the mixed state", () => {
    render(<Checkbox indeterminate aria-label="All" />);
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "mixed");
  });
});

describe("RadioGroup", () => {
  it("moves selection with arrow keys", async () => {
    render(
      <RadioGroup.Root aria-label="Size" defaultValue="s">
        <Label><RadioGroup.Item value="s" /> Small</Label>
        <Label><RadioGroup.Item value="l" /> Large</Label>
      </RadioGroup.Root>,
    );
    screen.getByRole("radio", { name: "Small" }).focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: "Large" })).toBeChecked();
    await expectAccessible();
  });
});

describe("Switch", () => {
  it("toggles", async () => {
    render(<Switch aria-label="Wifi" />);
    await userEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("switch")).toBeChecked();
    await expectAccessible();
  });
});

describe("Select", () => {
  const items = [{ value: "a", label: "Apple" }, { value: "b", label: "Banana" }];
  it("opens and picks with the keyboard", async () => {
    const onChange = vi.fn();
    render(
      <Select.Root items={items} onValueChange={(v) => onChange(v)}>
        <Select.Trigger aria-label="Fruit"><Select.Value placeholder="Pick one" /></Select.Trigger>
        <Select.Content>
          <Select.Group>
            <Select.GroupLabel>Fruit</Select.GroupLabel>
            {items.map((i) => <Select.Item key={i.value} value={i.value}>{i.label}</Select.Item>)}
          </Select.Group>
        </Select.Content>
      </Select.Root>,
    );
    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveTextContent("Pick one");
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await screen.findByRole("listbox");
    await expectAccessible();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(onChange).toHaveBeenCalled());
    expect(["a", "b"]).toContain(onChange.mock.calls[0]![0]);
    await waitFor(() => expect(trigger).not.toHaveTextContent("Pick one"));
  });
});

describe("Combobox", () => {
  const fruits = ["Apple", "Banana", "Cherry"];
  const list = (
    <Combobox.Content>
      <Combobox.Empty>Nothing found</Combobox.Empty>
      <Combobox.List>
        {(f: string) => <Combobox.Item key={f} value={f}>{f}</Combobox.Item>}
      </Combobox.List>
    </Combobox.Content>
  );
  it("filters, shows the empty state and selects", async () => {
    render(<Combobox.Root items={fruits}><Combobox.Input aria-label="Fruit" />{list}</Combobox.Root>);
    const input = screen.getByRole("combobox", { name: "Fruit" });
    await userEvent.type(input, "ban");
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1));
    await expectAccessible();
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(input).toHaveValue("Banana"));
    await userEvent.clear(input);
    await userEvent.type(input, "zzz");
    expect(await screen.findByText("Nothing found")).toBeInTheDocument();
  });
  it("adds and removes chips", async () => {
    render(
      <Combobox.Root items={fruits} multiple defaultValue={["Apple"]}>
        <Combobox.ChipsInput aria-label="Fruit">
          <Combobox.Value>
            {(value: string[]) => value.map((v) => <Combobox.Chip key={v} removeLabel={`Remove ${v}`}>{v}</Combobox.Chip>)}
          </Combobox.Value>
        </Combobox.ChipsInput>
        {list}
      </Combobox.Root>,
    );
    await expectAccessible();
    await userEvent.click(screen.getByLabelText("Remove Apple"));
    await waitFor(() => expect(screen.queryByText("Apple")).not.toBeInTheDocument());
  });
});

describe("Slider", () => {
  it("changes with arrow keys and names each range thumb", async () => {
    render(<><Slider aria-label="Volume" defaultValue={50} /><Slider defaultValue={[20, 80]} thumbLabels={["Min", "Max"]} /></>);
    const volume = screen.getByRole("slider", { name: "Volume" });
    volume.focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(volume).toHaveValue("51");
    expect(screen.getByRole("slider", { name: "Min" })).toHaveValue("20");
    expect(screen.getByRole("slider", { name: "Max" })).toHaveValue("80");
    await expectAccessible();
  });
});

describe("PinInput", () => {
  it("advances between cells and reports completion", async () => {
    const onComplete = vi.fn();
    render(<PinInput aria-label="Code" length={4} groupSize={2} onValueComplete={(v) => onComplete(v)} />);
    await userEvent.click(screen.getByRole("textbox", { name: "Code" }));
    await userEvent.keyboard("1234");
    await waitFor(() => expect(onComplete).toHaveBeenCalledWith("1234"));
    await expectAccessible();
  });
});

describe("PinInput errors", () => {
  it("marks every cell invalid", async () => {
    const { container, rerender } = render(<PinInput aria-label="Code" length={4} />);
    expect(container.querySelector("[data-invalid]")).toBeNull();
    rerender(<PinInput aria-label="Code" length={4} invalid />);
    expect(container.firstElementChild).toHaveAttribute("data-invalid");
    for (const cell of screen.getAllByRole("textbox")) {
      expect(cell).toHaveAttribute("aria-invalid", "true");
    }
    await expectAccessible();
  });
});

describe("Gliding highlight", () => {
  it("takes over with one pressed toggle and steps back with several", async () => {
    render(
      <ToggleGroup.Root multiple aria-label="Style" defaultValue={["b"]}>
        <ToggleGroup.Item value="b">Bold</ToggleGroup.Item>
        <ToggleGroup.Item value="i">Italic</ToggleGroup.Item>
      </ToggleGroup.Root>,
    );
    const group = screen.getByRole("group", { name: "Style" });
    expect(group).toHaveAttribute("data-gliding");
    await userEvent.click(screen.getByRole("button", { name: "Italic" }));
    await waitFor(() => expect(group).not.toHaveAttribute("data-gliding"));
    await userEvent.click(screen.getByRole("button", { name: "Bold" }));
    await waitFor(() => expect(group).toHaveAttribute("data-gliding"));
  });
});

describe("RatingGroup", () => {
  it("rates by click and keyboard", async () => {
    const onChange = vi.fn();
    render(<RatingGroup aria-label="Rating" onValueChange={onChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "3 of 5 stars" }));
    expect(onChange).toHaveBeenLastCalledWith(3);
    await userEvent.keyboard("{ArrowRight}");
    expect(onChange).toHaveBeenLastCalledWith(4);
    await expectAccessible();
  });
  it("stays put when read only", async () => {
    const onChange = vi.fn();
    render(<RatingGroup aria-label="Rating" readOnly defaultValue={2} onValueChange={onChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "5 of 5 stars" }));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole("radio", { name: "2 of 5 stars" })).toBeChecked();
  });
});

describe("Toggle and ToggleGroup", () => {
  it("presses", async () => {
    render(<Toggle aria-label="Bold">B</Toggle>);
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });
  it("works controlled, one at a time", async () => {
    function Demo() {
      const [value, setValue] = useState<string[]>(["left"]);
      return (
        <ToggleGroup.Root aria-label="Align" value={value} onValueChange={(v) => setValue(v)}>
          <ToggleGroup.Item value="left">Left</ToggleGroup.Item>
          <ToggleGroup.Item value="right">Right</ToggleGroup.Item>
        </ToggleGroup.Root>
      );
    }
    render(<Demo />);
    await userEvent.click(screen.getByText("Right"));
    expect(screen.getByText("Right")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Left")).toHaveAttribute("aria-pressed", "false");
    await expectAccessible();
  });
});
