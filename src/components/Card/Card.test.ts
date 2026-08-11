import React from "react";
import { render, screen } from "@testing-library/react";
import Card from "./Card";

describe("Card", () => {
  it("renders the title, description, and action button", () => {
    render(
      React.createElement(Card, {
        title: "Starter",
        description: "A simple card",
        buttonLabel: "Explore",
      }),
    );

    expect(screen.getByText("Starter")).toBeInTheDocument();
    expect(screen.getByText("A simple card")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Explore" })).toBeInTheDocument();
  });
});
