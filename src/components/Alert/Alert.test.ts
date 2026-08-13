import React from "react";
import { render, screen } from "@testing-library/react";
import { Alert } from "./Alert";

describe("Alert", () => {
  it("renders the title and message", () => {
    render(React.createElement(Alert, { title: "Heads up", children: "Saved successfully." }));

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Heads up")).toBeInTheDocument();
    expect(screen.getByText("Saved successfully.")).toBeInTheDocument();
  });
});
