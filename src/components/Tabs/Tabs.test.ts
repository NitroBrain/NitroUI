import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Tabs from "./Tabs";

describe("Tabs", () => {
  it("switches the active panel", () => {
    render(
      React.createElement(Tabs, {
        items: [
          { id: "overview", label: "Overview", content: "Overview content" },
          { id: "details", label: "Details", content: "Details content" },
        ],
        defaultTabId: "overview",
      }),
    );

    fireEvent.click(screen.getByRole("tab", { name: "Details" }));

    expect(screen.getByRole("tab", { name: "Details" })).toHaveAttribute("aria-selected", "true");
  });
});
