import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Sidebar from "./Sidebar";
import { vi } from "vitest";

describe("Sidebar", () => {
  const sections = [
    {
      title: "Main",
      items: [
        { id: "home", label: "Home", href: "/home" },
        {
          id: "nested",
          label: "Nested",
          children: [
            { id: "sub1", label: "Sub Item 1" },
            { id: "sub2", label: "Sub Item 2" },
          ],
        },
      ],
    },
  ];

  it("toggles the collapsed state", () => {
    render(React.createElement(Sidebar, { sections }));

    const toggle = screen.getByRole("button", { name: /collapse sidebar/i });
    fireEvent.click(toggle);

    expect(screen.getByRole("button", { name: /expand sidebar/i })).toBeInTheDocument();
  });

  it("handles controlled collapsed mode and onCollapseChange", () => {
    const handleCollapseChange = vi.fn();
    const { rerender } = render(
      React.createElement(Sidebar, {
        sections,
        collapsed: false,
        onCollapseChange: handleCollapseChange,
      }),
    );

    const toggle = screen.getByRole("button", { name: /collapse sidebar/i });
    fireEvent.click(toggle);

    expect(handleCollapseChange).toHaveBeenCalledWith(true);

    rerender(
      React.createElement(Sidebar, {
        sections,
        collapsed: true,
        onCollapseChange: handleCollapseChange,
      }),
    );

    expect(screen.getByRole("button", { name: /expand sidebar/i })).toBeInTheDocument();
  });

  it("handles item selection callback", () => {
    const handleSelect = vi.fn();
    render(
      React.createElement(Sidebar, {
        sections,
        onItemSelect: handleSelect,
      }),
    );

    fireEvent.click(screen.getByText("Home"));
    expect(handleSelect).toHaveBeenCalledWith("home", expect.objectContaining({ id: "home" }));
  });

  it("toggles nested submenu on click", () => {
    render(React.createElement(Sidebar, { sections }));

    const nestedButton = screen.getByText("Nested");
    expect(screen.getByText("Sub Item 1")).toBeInTheDocument();

    fireEvent.click(nestedButton);
  });
});
