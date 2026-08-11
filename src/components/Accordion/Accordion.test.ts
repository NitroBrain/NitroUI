import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Accordion from "./Accordion";

describe("Accordion", () => {
  it("toggles content visibility", () => {
    render(
      React.createElement(Accordion, {
        items: [{ id: "details", header: "Details", content: "Accordion body" }],
      }),
    );

    const toggle = screen.getByRole("button", { name: /details/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Accordion body")).toBeInTheDocument();
  });
});
