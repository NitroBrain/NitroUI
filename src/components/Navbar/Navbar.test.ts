import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Navbar from "./Navbar";

describe("Navbar", () => {
  it("opens the mobile menu", () => {
    render(
      React.createElement(Navbar, {
        items: [{ id: "home", label: "Home", href: "/home" }],
        showMobileToggle: true,
      }),
    );

    const toggle = screen.getByRole("button", { name: /open navigation/i });
    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-label", "Close navigation");
  });
});
