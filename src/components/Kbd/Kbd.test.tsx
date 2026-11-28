import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Kbd, KbdGroup } from "./Kbd";

describe("Kbd", () => {
  it("renders a semantic kbd element with children", () => {
    render(<Kbd>K</Kbd>);
    const kbd = screen.getByText("K");
    expect(kbd).toBeInTheDocument();
    expect(kbd.tagName.toLowerCase()).toBe("kbd");
  });

  it("renders mapped symbols for known keys", () => {
    const { rerender } = render(<Kbd keys="cmd" />);
    expect(screen.getByText("⌘")).toBeInTheDocument();
    expect(screen.getByTitle("Command")).toBeInTheDocument();

    rerender(<Kbd keys="ctrl" />);
    expect(screen.getByText("⌃")).toBeInTheDocument();
    expect(screen.getByTitle("Control")).toBeInTheDocument();

    rerender(<Kbd keys="shift" />);
    expect(screen.getByText("⇧")).toBeInTheDocument();

    rerender(<Kbd keys="enter" />);
    expect(screen.getByText("↵")).toBeInTheDocument();

    rerender(<Kbd keys="esc" />);
    expect(screen.getByText("esc")).toBeInTheDocument();
  });

  it("uppercases single letter keys automatically", () => {
    render(<Kbd keys="k" />);
    expect(screen.getByText("K")).toBeInTheDocument();
  });

  it("renders array of keys with separator", () => {
    render(<Kbd keys={["ctrl", "k"]} separator="+" />);
    expect(screen.getByText("⌃")).toBeInTheDocument();
    expect(screen.getByText("K")).toBeInTheDocument();
    expect(screen.getByText("+")).toBeInTheDocument();
  });

  it("applies variant classes properly", () => {
    const { rerender } = render(<Kbd variant="outline">A</Kbd>);
    expect(screen.getByText("A")).toHaveClass("from-elevated-2");

    rerender(<Kbd variant="subtle">A</Kbd>);
    expect(screen.getByText("A")).toHaveClass("bg-overlay/[0.06]");

    rerender(<Kbd variant="solid">A</Kbd>);
    expect(screen.getByText("A")).toHaveClass("bg-primary");

    rerender(<Kbd variant="ghost">A</Kbd>);
    expect(screen.getByText("A")).toHaveClass("bg-transparent");
  });

  it("applies size classes properly", () => {
    const { rerender } = render(<Kbd size="xs">A</Kbd>);
    expect(screen.getByText("A")).toHaveClass("text-[10px]");

    rerender(<Kbd size="sm">A</Kbd>);
    expect(screen.getByText("A")).toHaveClass("text-xs");

    rerender(<Kbd size="md">A</Kbd>);
    expect(screen.getByText("A")).toHaveClass("text-sm");

    rerender(<Kbd size="lg">A</Kbd>);
    expect(screen.getByText("A")).toHaveClass("text-base");
  });

  it("forwards ref to the kbd element", () => {
    const ref = React.createRef<HTMLElement>();
    render(<Kbd ref={ref}>Z</Kbd>);
    expect(ref.current).toBeInstanceOf(HTMLElement);
    expect(ref.current?.tagName.toLowerCase()).toBe("kbd");
  });

  it("applies custom className and attributes", () => {
    render(
      <Kbd className="custom-class" data-testid="kbd-el">
        X
      </Kbd>,
    );
    const el = screen.getByTestId("kbd-el");
    expect(el).toHaveClass("custom-class");
  });

  it("renders Kbd.Group with children and separator", () => {
    render(
      <Kbd.Group separator="+">
        <Kbd keys="cmd" />
        <Kbd keys="shift" />
        <Kbd>P</Kbd>
      </Kbd.Group>,
    );

    expect(screen.getByText("⌘")).toBeInTheDocument();
    expect(screen.getByText("⇧")).toBeInTheDocument();
    expect(screen.getByText("P")).toBeInTheDocument();
    const separators = screen.getAllByText("+");
    expect(separators.length).toBe(2);
  });

  it("inherits size and variant from Kbd.Group context", () => {
    render(
      <KbdGroup size="lg" variant="solid">
        <Kbd>1</Kbd>
        <Kbd>2</Kbd>
      </KbdGroup>,
    );

    const first = screen.getByText("1");
    const second = screen.getByText("2");

    expect(first).toHaveClass("text-base");
    expect(first).toHaveClass("bg-primary");
    expect(second).toHaveClass("text-base");
    expect(second).toHaveClass("bg-primary");
  });
});
