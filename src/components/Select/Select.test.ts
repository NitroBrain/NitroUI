import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Select from "./Select";

describe("Select", () => {
  it("shows the default option and allows selection changes", () => {
    const handleSelect = vi.fn();

    render(
      React.createElement(Select, {
        options: [
          { id: "basic", label: "Basic" },
          { id: "pro", label: "Pro" },
        ],
        defaultOptionId: "basic",
        onOptionSelect: handleSelect,
      }),
    );

    fireEvent.click(screen.getByRole("button", { name: /basic/i }));
    fireEvent.click(screen.getByRole("option", { name: "Pro" }));

    expect(handleSelect).toHaveBeenCalledWith("pro");
    expect(screen.getByRole("button", { name: /pro/i })).toBeInTheDocument();
  });
});
