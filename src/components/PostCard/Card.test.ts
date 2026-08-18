import React from "react";
import { render, screen } from "@testing-library/react";
import PostCard from "./PostCard";

describe("PostCard", () => {
  it("renders the title, description, and action button", () => {
    render(
      React.createElement(PostCard, {
        title: "Starter",
        description: "A simple card",
        buttonLabel: "Explore",
        views: 0,
      }),
    );

    expect(screen.getByText("Starter")).toBeInTheDocument();
    expect(screen.getByText("A simple postcard")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Explore" })).toBeInTheDocument();
  });
});
