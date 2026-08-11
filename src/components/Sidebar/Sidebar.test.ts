import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Sidebar from "./Sidebar";

describe("Sidebar", () => {
  it("toggles the collapsed state", () => {
    render(
      React.createElement(Sidebar, {
        sections: [{ title: "Main", items: [{ id: "home", label: "Home", href: "/home" }] }],
      }),
    );

    const toggle = screen.getByRole("button", { name: /collapse sidebar/i });
    fireEvent.click(toggle);

    expect(screen.getByRole("button", { name: /expand sidebar/i })).toBeInTheDocument();
  });
});
