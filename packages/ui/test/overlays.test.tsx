import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AlertDialog, ContextMenu, DatePicker, Dialog, DropdownMenu, LinkPreview, Popover, Tooltip } from "../src";
import { expectAccessible } from "./axe";

describe("Dialog", () => {
  it("names itself, closes with Escape and returns focus", async () => {
    render(
      <Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Content><Dialog.Title>Edit</Dialog.Title><Dialog.Description>Change it</Dialog.Description></Dialog.Content>
      </Dialog.Root>,
    );
    await userEvent.click(screen.getByText("Open"));
    const dialog = await screen.findByRole("dialog", { name: "Edit" });
    expect(dialog).toHaveAccessibleDescription("Change it");
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement));
    await expectAccessible(dialog);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await waitFor(() => expect(screen.getByText("Open")).toHaveFocus());
  });

  it("stays open while a date is picked inside it", async () => {
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Content><Dialog.Title>Book</Dialog.Title><DatePicker label="Day" /></Dialog.Content>
      </Dialog.Root>,
    );
    await userEvent.click(await screen.findByRole("button", { name: /Choose date/ }));
    const grid = await screen.findByRole("grid");
    await userEvent.click(grid.querySelector<HTMLElement>('td [tabindex="0"]')!);
    await waitFor(() => expect(screen.queryByRole("grid")).not.toBeInTheDocument());
    expect(screen.getByRole("dialog", { name: "Book" })).toBeInTheDocument();
  });
});

describe("AlertDialog", () => {
  it("runs the action and closes", async () => {
    const onClick = vi.fn();
    render(
      <AlertDialog.Root>
        <AlertDialog.Trigger>Delete</AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Title>Sure?</AlertDialog.Title>
          <AlertDialog.Description>Gone for good</AlertDialog.Description>
          <AlertDialog.Footer><AlertDialog.Cancel>No</AlertDialog.Cancel><AlertDialog.Action onClick={onClick}>Yes</AlertDialog.Action></AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog.Root>,
    );
    await userEvent.click(screen.getByText("Delete"));
    await expectAccessible(await screen.findByRole("alertdialog", { name: "Sure?" }));
    await userEvent.click(screen.getByText("Yes"));
    expect(onClick).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument());
  });
});

describe("Popover", () => {
  it("opens and closes with Escape", async () => {
    render(<Popover.Root><Popover.Trigger>Size</Popover.Trigger><Popover.Content><Popover.Title>Resize</Popover.Title></Popover.Content></Popover.Root>);
    await userEvent.click(screen.getByText("Size"));
    await expectAccessible(await screen.findByRole("dialog", { name: "Resize" }));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});

describe("Tooltip and LinkPreview", () => {
  it("open on keyboard focus", async () => {
    render(
      <>
        <Tooltip.Provider delay={0}><Tooltip.Root><Tooltip.Trigger>Icon</Tooltip.Trigger><Tooltip.Content>Tip text</Tooltip.Content></Tooltip.Root></Tooltip.Provider>
        <LinkPreview.Root><LinkPreview.Trigger href="/x" delay={0}>Link</LinkPreview.Trigger><LinkPreview.Content>Preview text</LinkPreview.Content></LinkPreview.Root>
      </>,
    );
    await userEvent.tab();
    expect(await screen.findByText("Tip text")).toBeInTheDocument();
    await userEvent.tab();
    expect(await screen.findByText("Preview text")).toBeInTheDocument();
    await expectAccessible();
  });
});

describe("DropdownMenu", () => {
  it("supports arrow keys, checkbox items and submenus", async () => {
    const onEdit = vi.fn();
    render(
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>Menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item onClick={onEdit}>Edit <DropdownMenu.Shortcut>E</DropdownMenu.Shortcut></DropdownMenu.Item>
          <DropdownMenu.CheckboxItem defaultChecked>Pinned</DropdownMenu.CheckboxItem>
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger>Share</DropdownMenu.SubTrigger>
            <DropdownMenu.SubContent><DropdownMenu.Item>Email</DropdownMenu.Item></DropdownMenu.SubContent>
          </DropdownMenu.Sub>
        </DropdownMenu.Content>
      </DropdownMenu.Root>,
    );
    const trigger = screen.getByText("Menu");
    trigger.focus();
    await userEvent.keyboard("{ArrowDown}");
    await expectAccessible(await screen.findByRole("menu"));
    expect(screen.getByRole("menuitemcheckbox")).toBeChecked();
    await waitFor(() => expect(screen.getByRole("menuitem", { name: /Edit/ })).toHaveFocus());
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowRight}");
    expect(await screen.findByRole("menuitem", { name: "Email" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("menuitem", { name: /Edit/ }));
    expect(onEdit).toHaveBeenCalledOnce();
  });
});

describe("ContextMenu", () => {
  it("opens on right click", async () => {
    render(<ContextMenu.Root><ContextMenu.Trigger>Area</ContextMenu.Trigger><ContextMenu.Content><ContextMenu.Item>Copy</ContextMenu.Item></ContextMenu.Content></ContextMenu.Root>);
    fireEvent.contextMenu(screen.getByText("Area"));
    await expectAccessible(await screen.findByRole("menu"));
    expect(screen.getByRole("menuitem", { name: "Copy" })).toBeInTheDocument();
  });
});

describe("Cascade", () => {
  const open = async (reduced: boolean) => {
    const animated: string[] = [];
    const original = window.matchMedia;
    window.matchMedia = ((query: string) => ({ ...original(query), matches: reduced })) as typeof window.matchMedia;
    Element.prototype.animate = function (this: Element) {
      animated.push(this.textContent ?? "");
      return {} as Animation;
    };
    try {
      render(
        <Dialog.Root defaultOpen>
          <Dialog.Content>
            <Dialog.Title>Edit</Dialog.Title>
            <Dialog.Description>Details</Dialog.Description>
          </Dialog.Content>
        </Dialog.Root>,
      );
      await screen.findByRole("dialog");
    } finally {
      window.matchMedia = original;
      delete (Element.prototype as Partial<Element>).animate;
    }
    return animated;
  };
  it("brings dialog content in one by one", async () => {
    expect(await open(false)).toEqual(["Edit", "Details"]);
  });
  it("stays still for reduced motion", async () => {
    expect(await open(true)).toEqual([]);
  });
});
