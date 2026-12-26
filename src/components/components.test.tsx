import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState, type ComponentProps } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppShell, NavItem } from "./AppShell.tsx";
import { Button } from "./Button.tsx";
import { ChoiceList } from "./ChoiceList.tsx";
import { CodeBlock } from "./CodeBlock.tsx";
import { ConfirmDialog } from "./ConfirmDialog.tsx";
import { Dialog } from "./Dialog.tsx";
import { FilterChips } from "./FilterChips.tsx";
import { Menu } from "./Menu.tsx";
import { NavList } from "./NavList.tsx";
import { Popover } from "./Popover.tsx";
import { RadioCards } from "./RadioCards.tsx";
import { SketchPad, type SketchStroke } from "./SketchPad.tsx";
import { SegmentedControl } from "./SegmentedControl.tsx";
import { SegmentedProgress } from "./SegmentedProgress.tsx";
import { SelectableList, type SelectableItem } from "./SelectableList.tsx";
import { Sheet } from "./Sheet.tsx";
import { Slider } from "./Slider.tsx";
import { ProgressButton, TaskList } from "./TaskList.tsx";
import { TextField } from "./TextField.tsx";
import { ThemeSwitch } from "./Theme.tsx";

describe("Button", () => {
  it("lets a className override a variant color", () => {
    render(
      <Button variant="secondary" className="bg-surface">
        Save
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveClass("bg-surface");
    expect(button).not.toHaveClass("bg-raised");
  });

  it("renders its child link without a button type", () => {
    render(
      <Button asChild>
        <a href="/books">Books</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Books" });
    expect(link).not.toHaveAttribute("type");
    expect(link).toHaveClass("rounded-md");
  });
});

describe("CodeBlock", () => {
  it("copies its code and says so on the button", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    render(<CodeBlock code={"make install\nmake dev"} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument();
    expect(writeText.mock.calls).toEqual([["make install\nmake dev"]]);
  });
});

describe("ChoiceList", () => {
  it("names each choice by its title and description and reports the one chosen", async () => {
    const onChoose = vi.fn();
    render(
      <ChoiceList
        label="Where to keep it"
        choices={[
          { value: "cloud", title: "Cloud", description: "Kept online" },
          { value: "disk", title: "This computer" },
        ]}
        onChoose={onChoose}
      />,
    );
    expect(screen.getByRole("list", { name: "Where to keep it" })).toBeInTheDocument();
    await userEvent.click(
      screen.getByRole("button", { name: "Cloud", description: "Kept online" }),
    );
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(onChoose.mock.calls).toEqual([["cloud"], ["disk"]]);
  });
});

describe("RadioCards", () => {
  it("reports the card chosen and shows only that card's detail", async () => {
    function Example() {
      const [value, setValue] = useState<"all" | "some">("all");
      return (
        <RadioCards
          label="What to keep"
          value={value}
          onValueChange={setValue}
          options={[
            { value: "all", title: "Everything", description: "Keeps it all" },
            { value: "some", title: "Some", detail: <p>How much</p> },
          ]}
        />
      );
    }
    render(<Example />);
    expect(screen.getByRole("radiogroup", { name: "What to keep" })).toBeInTheDocument();
    expect(
      screen.getByRole("radio", { name: "Everything", description: "Keeps it all" }),
    ).toBeChecked();
    expect(screen.queryByText("How much")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("radio", { name: "Some" }));
    expect(screen.getByRole("radio", { name: "Some" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Everything" })).not.toBeChecked();
    expect(screen.getByText("How much")).toBeInTheDocument();
  });
});

describe("Slider", () => {
  it("shows its label and value, and reads the value to assistive tech", () => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    render(
      <Slider label="Space" min={1} max={10} value={5} valueText="5 GB" onValueChange={vi.fn()} />,
    );
    const slider = screen.getByRole("slider", { name: "Space" });
    expect(slider).toHaveAttribute("aria-valuetext", "5 GB");
    expect(screen.getByText("5 GB")).toBeVisible();
    vi.unstubAllGlobals();
  });
});

describe("Dialog", () => {
  it("goes back a step, closes on Escape, and returns focus to its opener", async () => {
    const onBack = vi.fn();
    function Example() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Button onClick={() => setOpen(true)}>Set up</Button>
          <Dialog
            title="Second step"
            description="Almost there"
            open={open}
            onOpenChange={setOpen}
            backLabel="Back to the first step"
            onBack={onBack}
          >
            <p>Body</p>
          </Dialog>
        </>
      );
    }
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Set up" }));
    expect(
      screen.getByRole("dialog", { name: "Second step", description: "Almost there" }),
    ).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Back to the first step" }));
    expect(onBack).toHaveBeenCalledOnce();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Set up" })).toHaveFocus();
  });
});

describe("SegmentedControl", () => {
  function Layouts({ onChange }: { onChange: (value: string) => void }) {
    const [value, setValue] = useState<"single" | "spread">("single");
    return (
      <SegmentedControl
        label="Layout"
        value={value}
        options={[
          { value: "single", label: "Single" },
          { value: "spread", label: "Spread" },
        ]}
        onValueChange={(next) => {
          onChange(next);
          setValue(next);
        }}
      />
    );
  }

  it("selects another option and never clears the selection", async () => {
    const onChange = vi.fn();
    render(<Layouts onChange={onChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "Spread" }));
    await userEvent.click(screen.getByRole("radio", { name: "Spread" }));
    expect(onChange.mock.calls).toEqual([["spread"]]);
    expect(screen.getByRole("radio", { name: "Spread" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("ThemeSwitch", () => {
  it("pins a chosen theme across reloads and clears it for the system theme", async () => {
    localStorage.setItem("tapestry-theme", "dark");
    const { unmount } = render(<ThemeSwitch />);
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await userEvent.click(screen.getByRole("radio", { name: "Light" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(localStorage.getItem("tapestry-theme")).toBe("light");
    await userEvent.click(screen.getByRole("radio", { name: "Match system" }));
    expect(document.documentElement).not.toHaveAttribute("data-theme");
    expect(localStorage.getItem("tapestry-theme")).toBeNull();
    unmount();
  });
});

describe("Sheet", () => {
  it("closes on the first Escape after opening", async () => {
    function Example() {
      const [open, setOpen] = useState(true);
      return (
        <Sheet title="Reading" open={open} onOpenChange={setOpen} closeLabel="Close settings">
          <p>Body</p>
        </Sheet>
      );
    }
    render(<Example />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("Sheet and ConfirmDialog", () => {
  it("return focus to the control that opened them", async () => {
    function Example() {
      const [sheet, setSheet] = useState(false);
      const [confirm, setConfirm] = useState(false);
      return (
        <>
          <Button onClick={() => setSheet(true)}>Settings</Button>
          <Button onClick={() => setConfirm(true)}>Delete</Button>
          <Sheet title="Settings" open={sheet} onOpenChange={setSheet}>
            <p>Body</p>
          </Sheet>
          <ConfirmDialog
            open={confirm}
            onOpenChange={setConfirm}
            title="Delete it?"
            description="It can't be recovered."
            confirmLabel="Delete it"
            onConfirm={() => undefined}
          />
        </>
      );
    }
    render(<Example />);
    const settings = screen.getByRole("button", { name: "Settings" });
    await userEvent.click(settings);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(settings).toHaveFocus();

    const remove = screen.getByRole("button", { name: "Delete" });
    await userEvent.click(remove);
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(remove).toHaveFocus();
  });

  it("return focus to a menu's trigger when a menu item opened them", async () => {
    function Example() {
      const [confirm, setConfirm] = useState(false);
      return (
        <>
          <Menu
            trigger={<Button>More</Button>}
            items={[{ label: "Delete", onSelect: () => setConfirm(true) }]}
          />
          <ConfirmDialog
            open={confirm}
            onOpenChange={setConfirm}
            title="Delete it?"
            description="It can't be recovered."
            confirmLabel="Delete it"
            onConfirm={() => undefined}
          />
        </>
      );
    }
    render(<Example />);
    const more = screen.getByRole("button", { name: "More" });
    await userEvent.click(more);
    await userEvent.click(screen.getByRole("menuitem", { name: "Delete" }));
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    expect(more).toHaveFocus();
  });
});

describe("Popover", () => {
  it("opens from its trigger and returns focus to it on Escape", async () => {
    render(
      <Popover trigger="喫茶店" triggerLabel="喫茶店, café">
        <p>café</p>
      </Popover>,
    );
    const trigger = screen.getByRole("button", { name: "喫茶店, café" });
    await userEvent.click(trigger);
    expect(screen.getByText("café")).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByText("café")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});

describe("NavItem", () => {
  function Link({ children, ...props }: ComponentProps<"a">) {
    return <a {...props}>{children}</a>;
  }

  it("renders its link with the icon and label and marks only the current page", () => {
    render(
      <AppShell
        label="Sections"
        brand="App"
        nav={
          <>
            <NavItem icon="今" label="Today" current>
              <Link href="/today" />
            </NavItem>
            <NavItem icon="書" label="Write">
              <Link href="/write" />
            </NavItem>
          </>
        }
      >
        <p>Body</p>
      </AppShell>,
    );
    const today = screen.getByRole("link", { name: "Today" });
    expect(today).toHaveAttribute("href", "/today");
    expect(today).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Write" })).not.toHaveAttribute("aria-current");
  });
});

describe("SketchPad", () => {
  it("keeps every point of a stroke drawn faster than the screen updates", () => {
    const strokes: SketchStroke[][] = [];
    function Example() {
      const [value, setValue] = useState<SketchStroke[]>([]);
      return (
        <SketchPad
          label="Trace"
          strokes={value}
          onStrokesChange={(next) => {
            strokes.push(next);
            setValue(next);
          }}
        />
      );
    }
    render(<Example />);
    const pad = screen.getByRole("img", { name: "Trace" });
    pad.getBoundingClientRect = () => DOMRect.fromRect({ x: 0, y: 0, width: 200, height: 200 });
    pad.setPointerCapture = () => {};
    act(() => {
      fireEvent.pointerDown(pad, { clientX: 20, clientY: 40 });
      fireEvent.pointerMove(pad, { clientX: 100, clientY: 100 });
      fireEvent.pointerMove(pad, { clientX: 180, clientY: 160 });
      fireEvent.pointerUp(pad);
    });
    expect(strokes.at(-1)).toEqual([
      [
        [10, 20],
        [50, 50],
        [90, 80],
      ],
    ]);
  });
});

describe("TextField", () => {
  function Bucket() {
    const [value, setValue] = useState("");
    return (
      <TextField
        label="Bucket"
        hint="Lowercase only."
        error={/[A-Z]/.test(value) ? "No capitals." : undefined}
        value={value}
        onValueChange={setValue}
      />
    );
  }

  it("names the input by its label, then swaps its hint for the error", async () => {
    render(<Bucket />);
    const input = screen.getByRole("textbox", { name: "Bucket" });
    expect(input).toHaveAccessibleDescription("Lowercase only.");
    expect(input).not.toBeInvalid();
    await userEvent.type(input, "Shelf");
    expect(input).toHaveValue("Shelf");
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription("No capitals.");
  });
});

describe("SegmentedProgress", () => {
  it("marks the segment the value falls in and reports the segment chosen", () => {
    const onSelect = vi.fn();
    render(
      <SegmentedProgress
        label="Chapters"
        value={0.5}
        onSelect={onSelect}
        segments={[
          { key: "a", label: "One", weight: 1 },
          { key: "b", label: "Two", weight: 3 },
        ]}
      />,
    );
    expect(screen.getByRole("button", { name: "Two" })).toHaveAttribute("aria-current", "step");
    expect(screen.getByRole("button", { name: "One" })).not.toHaveAttribute("aria-current");
    fireEvent.click(screen.getByRole("button", { name: "One" }));
    expect(onSelect.mock.calls).toEqual([[0]]);
  });
});

describe("NavList", () => {
  it("marks the current item and reports the item chosen", () => {
    const onSelect = vi.fn();
    render(
      <NavList
        label="Contents"
        current="b"
        onSelect={onSelect}
        items={[
          { key: "a", label: "Prep" },
          { key: "b", label: "Bake" },
        ]}
      />,
    );
    expect(screen.getByRole("button", { name: "Bake" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    fireEvent.click(screen.getByRole("button", { name: "Prep" }));
    expect(onSelect.mock.calls).toEqual([["a"]]);
  });
});

describe("FilterChips", () => {
  afterEach(cleanup);

  function Chips({ single }: { single?: boolean }) {
    const [value, setValue] = useState<string[]>(["all"]);
    return (
      <>
        <FilterChips
          label="Kinds"
          single={single}
          value={value}
          onValueChange={setValue}
          chips={[
            { value: "all", label: "All" },
            { value: "manga", label: "Manga" },
            { value: "manhwa", label: "Manhwa" },
          ]}
        />
        <output aria-label="Chosen">{value.join(",")}</output>
      </>
    );
  }

  it("keeps one chip chosen in single mode, even when the chosen one is pressed again", async () => {
    render(<Chips single />);
    await userEvent.click(screen.getByRole("radio", { name: "Manhwa" }));
    await userEvent.click(screen.getByRole("radio", { name: "Manhwa" }));
    expect(screen.getByRole("status", { name: "Chosen" })).toHaveTextContent("manhwa");
  });

  it("toggles chips independently in multiple mode", async () => {
    render(<Chips />);
    await userEvent.click(screen.getByRole("button", { name: "Manga" }));
    await userEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByRole("status", { name: "Chosen" })).toHaveTextContent(/^manga$/);
  });
});

describe("SelectableList", () => {
  afterEach(cleanup);

  const items: SelectableItem[] = [
    { id: "c1", title: "Chapter 1" },
    { id: "c2", title: "Chapter 2" },
    { id: "c3", title: "Chapter 3", disabled: true },
    { id: "c4", title: "Chapter 4" },
    { id: "c5", title: "Chapter 5" },
  ];

  function List() {
    const [selected, setSelected] = useState<string[]>([]);
    return (
      <>
        <SelectableList
          label="Chapters"
          items={items}
          selected={selected}
          onSelectedChange={setSelected}
        />
        <output aria-label="Chosen">{selected.join(",")}</output>
      </>
    );
  }

  it("selects a range with shift and skips rows that can't be picked", async () => {
    const user = userEvent.setup();
    render(<List />);
    await user.click(screen.getByRole("checkbox", { name: "Chapter 4" }));
    await user.keyboard("{Shift>}");
    await user.click(screen.getByRole("checkbox", { name: "Chapter 1" }));
    await user.keyboard("{/Shift}");
    expect(screen.getByRole("status", { name: "Chosen" })).toHaveTextContent(/^c1,c2,c4$/);
  });

  it("selects every open row, then none", async () => {
    render(<List />);
    await userEvent.click(screen.getByRole("button", { name: "Select all" }));
    expect(screen.getByRole("status", { name: "Chosen" })).toHaveTextContent(/^c1,c2,c4,c5$/);
    await userEvent.click(screen.getByRole("button", { name: "Select none" }));
    expect(screen.getByRole("status", { name: "Chosen" })).toHaveTextContent(/^$/);
  });
});

describe("TaskList", () => {
  afterEach(cleanup);

  it("offers cancel while a task waits or runs and retry once it fails", async () => {
    const onCancel = vi.fn();
    const onRetry = vi.fn();
    render(
      <TaskList
        label="Downloads"
        onCancel={onCancel}
        onRetry={onRetry}
        tasks={[
          { id: "a", title: "Dracula", state: "running", progress: 40 },
          {
            id: "b",
            title: "Middlemarch",
            state: "failed",
            problem: "The source isn't answering.",
          },
          { id: "c", title: "Walden", state: "done" },
        ]}
      />,
    );
    expect(screen.getByRole("progressbar", { name: "Dracula: 40%" })).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("The source isn't answering.");
    expect(screen.queryByRole("button", { name: "Cancel Walden" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Retry Dracula" })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Cancel Dracula" }));
    await userEvent.click(screen.getByRole("button", { name: "Retry Middlemarch" }));
    expect(onCancel).toHaveBeenCalledWith("a");
    expect(onRetry).toHaveBeenCalledWith("b");
  });

  it("can't be pressed again while its task runs, and can once it's done", () => {
    const { rerender } = render(
      <ProgressButton state="running" progress={62.4} working="Adding" done="Read">
        Add to library
      </ProgressButton>,
    );
    expect(screen.getByRole("button", { name: "Adding 62%" })).toBeDisabled();
    rerender(
      <ProgressButton state="done" working="Adding" done="Read">
        Add to library
      </ProgressButton>,
    );
    expect(screen.getByRole("button", { name: "Read" })).toBeEnabled();
  });
});
