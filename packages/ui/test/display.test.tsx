import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Accordion, AspectRatio, Avatar, cn, Collapsible, Meter, Progress, ScrollArea, Separator } from "../src";
import { expectAccessible } from "./axe";

describe("cn", () => {
  it("understands the kit's own tokens", () => {
    expect(cn("h-input rounded-input shadow-mini", "h-10 rounded-card shadow-popover")).toBe("h-10 rounded-card shadow-popover");
    expect(cn("rounded-leaf", "rounded-full")).toBe("rounded-full");
    expect(cn("bg-muted", false, undefined, "bg-accent")).toBe("bg-accent");
  });
});

describe("Accordion", () => {
  it("opens one item at a time inside a heading", async () => {
    render(
      <Accordion.Root>
        {["One", "Two"].map((t) => (
          <Accordion.Item key={t} value={t}>
            <Accordion.Trigger level={2}>{t}</Accordion.Trigger>
            <Accordion.Content>{t} content</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>,
    );
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(2);
    await userEvent.click(screen.getByRole("button", { name: "One" }));
    expect(await screen.findByText("One content")).toBeVisible();
    await expectAccessible();
    await userEvent.click(screen.getByRole("button", { name: "Two" }));
    await waitFor(() => expect(screen.queryByText("One content")).not.toBeInTheDocument());
  });
});

describe("Collapsible", () => {
  it("toggles", async () => {
    render(<Collapsible.Root><Collapsible.Trigger>More</Collapsible.Trigger><Collapsible.Content>Hidden</Collapsible.Content></Collapsible.Root>);
    const trigger = screen.getByRole("button");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    expect(await screen.findByText("Hidden")).toBeVisible();
    await expectAccessible();
  });
});

describe("Avatar", () => {
  it("shows the fallback until an image loads", async () => {
    render(<Avatar.Root><Avatar.Image src="/x.png" alt="Ada" /><Avatar.Fallback>AL</Avatar.Fallback></Avatar.Root>);
    expect(screen.getByText("AL")).toBeInTheDocument();
    await expectAccessible();
  });
});

describe("AspectRatio and Separator", () => {
  it("render", async () => {
    render(<><AspectRatio ratio={2} data-testid="r" /><Separator orientation="vertical" /></>);
    expect(screen.getByTestId("r").style.aspectRatio).toContain("2");
    expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "vertical");
    await expectAccessible();
  });
});

describe("Progress and Meter", () => {
  it("expose their values", async () => {
    render(<><Progress label="Upload" value={40} showValue /><Meter label="Disk" value={70} /><Progress aria-label="Busy" value={null} /></>);
    expect(screen.getByRole("progressbar", { name: "Upload" })).toHaveAttribute("aria-valuenow", "40");
    expect(screen.getByRole("progressbar", { name: "Busy" })).not.toHaveAttribute("aria-valuenow");
    expect(screen.getByRole("meter", { name: "Disk" })).toHaveAttribute("aria-valuenow", "70");
    await expectAccessible();
  });
});

describe("ScrollArea", () => {
  it("renders content", async () => {
    render(<ScrollArea orientation="both" className="h-20">Long text</ScrollArea>);
    expect(screen.getByText("Long text")).toBeInTheDocument();
    await expectAccessible();
  });
});
