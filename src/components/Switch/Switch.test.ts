import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Switch from "./Switch";

describe("Switch", () => {
  it("toggles through the switch control", () => {
    const handleChange = vi.fn();

    render(
      React.createElement(Switch, {
        checked: false,
        onChange: handleChange,
        label: "Enable feature",
      }),
    );

    fireEvent.click(screen.getByRole("switch"));

    expect(handleChange).toHaveBeenCalledWith(true);
  });
});
