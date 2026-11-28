import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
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

  const renderThree = () =>
    render(
      React.createElement(Carousel, {
        items: ["one", "two", "three"].map((k) => React.createElement("div", { key: k }, k)),
      }),
    );

  it("loops forward from the last slide to the first without rewinding", () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "requestAnimationFrame"] });
    const { container } = renderThree();
    const track = container.firstElementChild?.firstElementChild as HTMLElement;
    const next = screen.getByRole("button", { name: /next slide/i });

    fireEvent.click(next);
    fireEvent.click(next);
    fireEvent.click(next);
    expect(track).toHaveStyle({ transform: "translateX(-300%)" });
    expect(track.style.transition).not.toBe("none");

    act(() => vi.advanceTimersByTime(600));
    expect(track).toHaveStyle({ transform: "translateX(-0%)" });
    expect(track.style.transition).toBe("none");
    expect(screen.getByRole("button", { name: "Go to slide 1" }).className).toContain("w-5");
    vi.useRealTimers();
  });

  it("loops backward from the first slide to the last", () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "requestAnimationFrame"] });
    const { container } = renderThree();
    const track = container.firstElementChild?.firstElementChild as HTMLElement;

    fireEvent.click(screen.getByRole("button", { name: /previous slide/i }));
    expect(track).toHaveStyle({ transform: "translateX(-300%)" });
    act(() => vi.advanceTimersByTime(40));
    expect(track).toHaveStyle({ transform: "translateX(-200%)" });
    expect(screen.getByRole("button", { name: "Go to slide 3" }).className).toContain("w-5");
    vi.useRealTimers();
  });
});
