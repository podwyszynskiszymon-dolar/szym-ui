import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Command, Menubar, NavigationMenu, Pagination, Tabs, Toolbar } from "../src";
import { getPageItems } from "../src/components/pagination/pages";
import { expectAccessible } from "./axe";

describe("Tabs", () => {
  it("switches panels", async () => {
    render(
      <Tabs.Root defaultValue="a">
        <Tabs.List aria-label="Views"><Tabs.Trigger value="a">A</Tabs.Trigger><Tabs.Trigger value="b">B</Tabs.Trigger></Tabs.List>
        <Tabs.Content value="a">Panel A</Tabs.Content><Tabs.Content value="b">Panel B</Tabs.Content>
      </Tabs.Root>,
    );
    await userEvent.click(screen.getByRole("tab", { name: "A" }));
    await userEvent.keyboard("{ArrowRight}{Enter}");
    expect(await screen.findByText("Panel B")).toBeVisible();
    await expectAccessible();
  });
});

describe("Menubar", () => {
  it("opens a menu", async () => {
    render(
      <Menubar.Root aria-label="App">
        <Menubar.Menu><Menubar.Trigger>File</Menubar.Trigger><Menubar.Content><Menubar.Item>New</Menubar.Item></Menubar.Content></Menubar.Menu>
        <Menubar.Menu><Menubar.Trigger>Edit</Menubar.Trigger><Menubar.Content><Menubar.Item>Undo</Menubar.Item></Menubar.Content></Menubar.Menu>
      </Menubar.Root>,
    );
    await expectAccessible();
    await userEvent.click(screen.getByText("File"));
    expect(await screen.findByRole("menuitem", { name: "New" })).toBeInTheDocument();
  });
});

describe("NavigationMenu", () => {
  it("opens content with links", async () => {
    render(
      <NavigationMenu.Root aria-label="Main">
        <NavigationMenu.List>
          <NavigationMenu.Item><NavigationMenu.Trigger>Learn</NavigationMenu.Trigger><NavigationMenu.Content><NavigationMenu.Link variant="card" href="/intro">Intro</NavigationMenu.Link></NavigationMenu.Content></NavigationMenu.Item>
          <NavigationMenu.Item><NavigationMenu.Link href="/docs">Docs</NavigationMenu.Link></NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>,
    );
    await expectAccessible();
    await userEvent.click(screen.getByRole("button", { name: "Learn" }));
    expect(await screen.findByRole("link", { name: "Intro" })).toHaveAttribute("href", "/intro");
  });
});

describe("Toolbar", () => {
  it("moves through toggles, buttons and links with arrows", async () => {
    render(
      <Toolbar.Root aria-label="Format">
        <Toolbar.ToggleGroup multiple aria-label="Style"><Toolbar.ToggleItem value="b">Bold</Toolbar.ToggleItem><Toolbar.ToggleItem value="i">Italic</Toolbar.ToggleItem></Toolbar.ToggleGroup>
        <Toolbar.Separator /><Toolbar.Button>Save</Toolbar.Button><Toolbar.Link href="/x">Help</Toolbar.Link>
      </Toolbar.Root>,
    );
    await userEvent.tab();
    expect(screen.getByText("Bold")).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(screen.getByText("Bold")).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    expect(screen.getByText("Save")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByText("Help")).toHaveFocus();
    await expectAccessible();
  });
});

describe("Pagination", () => {
  it("keeps a constant number of slots and never repeats a page", () => {
    for (const siblings of [0, 1, 2]) {
      for (let page = 1; page <= 20; page++) {
        const items = getPageItems(page, 20, siblings);
        expect(items).toHaveLength(siblings * 2 + 5);
        expect(new Set(items).size).toBe(items.length);
        expect(items).toContain(page);
      }
    }
    expect(getPageItems(1, 3)).toEqual([1, 2, 3]);
  });
  it("changes page and disables the ends", async () => {
    const onPageChange = vi.fn();
    render(<Pagination count={95} showSummary onPageChange={onPageChange} />);
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Page 10" }));
    expect(onPageChange).toHaveBeenCalledWith(10);
    expect(screen.getByRole("button", { name: "Page 10" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
    expect(screen.getByText("Showing 91 – 95 of 95")).toBeInTheDocument();
    await expectAccessible();
  });
  it("renders links", async () => {
    render(<Pagination count={30} page={2} getPageHref={(p) => `/blog/${p}`} />);
    expect(screen.getByRole("link", { name: "Next page" })).toHaveAttribute("href", "/blog/3");
    await expectAccessible();
  });
});

describe("Command", () => {
  it("filters, runs the highlighted command with Enter and keeps the query", async () => {
    const run = vi.fn();
    render(
      <Command.Dialog open onOpenChange={() => {}}>
        <Command.Root items={["Open file", "New window"]}>
          <Command.Input placeholder="Search" aria-label="Search" />
          <Command.Empty>No results</Command.Empty>
          <Command.List>{(i: string) => <Command.Item key={i} value={i} onClick={() => run(i)}>{i}</Command.Item>}</Command.List>
        </Command.Root>
      </Command.Dialog>,
    );
    const input = await screen.findByLabelText("Search");
    await expectAccessible(screen.getByRole("dialog"));
    await userEvent.type(input, "new");
    await waitFor(() => expect(screen.getAllByRole("option")).toHaveLength(1));
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(run).toHaveBeenCalledWith("New window"));
    expect(input).toHaveValue("new");
    await userEvent.type(input, "zz");
    expect(await screen.findByText("No results")).toBeInTheDocument();
  });
});
