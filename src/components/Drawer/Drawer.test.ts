import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Drawer from "./Drawer";

describe("Drawer", () => {
  it("toggles the drawer open state", () => {
    render(React.createElement(Drawer, { ariaLabel: "Main drawer", children: "Drawer content" }));

    const toggle = screen.getByRole("button", { name: /main drawer/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("dialog", { name: /main drawer/i })).toBeInTheDocument();
    expect(screen.getByText("Drawer content")).toBeInTheDocument();
  });
});
