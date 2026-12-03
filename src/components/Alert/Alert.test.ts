import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { CircleCheck } from "lucide-react";
import Alert from "./Alert";

describe("Alert", () => {
  it("renders the title and message", () => {
    render(React.createElement(Alert, { title: "Heads up", children: "Saved successfully." }));

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Heads up")).toBeInTheDocument();
    expect(screen.getByText("Saved successfully.")).toBeInTheDocument();
  });

  it("renders an action slot", () => {
    render(
      React.createElement(
        Alert,
        { title: "Heads up", action: React.createElement("button", null, "Retry") },
        "Try again.",
      ),
    );

    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
  });

  it("calls onDismiss when the close button is pressed", () => {
    const onDismiss = vi.fn();

    render(React.createElement(Alert, { title: "Heads up", onDismiss }));

    fireEvent.click(screen.getByRole("button", { name: /dismiss alert/i }));

    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("uses a custom icon and dismiss label", () => {
    render(
      React.createElement(Alert, {
        title: "Heads up",
        icon: CircleCheck,
        onDismiss: () => {},
        dismissLabel: "Close notice",
      }),
    );

    expect(screen.getByRole("button", { name: "Close notice" })).toBeInTheDocument();
    expect(document.querySelector("svg.lucide-circle-check")).toBeInTheDocument();
  });
});
