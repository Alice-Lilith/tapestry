import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button.tsx";
import { SegmentedControl } from "./SegmentedControl.tsx";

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
    expect(link).toHaveClass("rounded-full");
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
