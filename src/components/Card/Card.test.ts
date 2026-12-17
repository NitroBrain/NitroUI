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

  it("renders custom actions and a stretched link", () => {
    render(
      React.createElement(Card, {
        title: "Project",
        description: "A project card",
        href: "/projects/project",
        actions: React.createElement("a", { href: "https://example.com" }, "External"),
      }),
    );

    expect(screen.getByRole("link", { name: "Project" })).toHaveAttribute(
      "href",
      "/projects/project",
    );
    expect(screen.getByRole("link", { name: "External" })).toHaveAttribute(
      "href",
      "https://example.com",
    );
  });
});
