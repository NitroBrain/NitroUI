import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Input from "./Input";

describe("Input", () => {
  it("clears the value when the clear button is clicked", () => {
    const handleChange = vi.fn();

    render(
      React.createElement(Input, {
        value: "Search term",
        onChange: handleChange,
        clearable: true,
        label: "Search field",
        id: "search-field",
      }),
    );

    fireEvent.click(screen.getByRole("button"));

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({ target: { value: "" } }));
  });
});
