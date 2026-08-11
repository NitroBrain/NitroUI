import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Carousel from "./Carousel";

describe("Carousel", () => {
  it("navigates between slides", () => {
    const { container } = render(
      React.createElement(Carousel, {
        items: [
          React.createElement("div", { key: "one" }, "Slide one"),
          React.createElement("div", { key: "two" }, "Slide two"),
        ],
      }),
    );

    const track = container.firstElementChild?.firstElementChild as HTMLElement | null;
    expect(track).toHaveStyle({ transform: "translateX(-0%)" });
    fireEvent.click(screen.getByRole("button", { name: /next slide/i }));
    expect(track).toHaveStyle({ transform: "translateX(-100%)" });
  });
});
