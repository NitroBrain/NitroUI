import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { NotFound } from "./NotFound";

describe("NotFound", () => {
  it("renders full-screen 404 state with path and actions", () => {
    const onHome = vi.fn();
    const onBack = vi.fn();

    render(
      <NotFound
        path="/missing/route"
        onHome={onHome}
        onBack={onBack}
        links={[{ label: "Dashboard", href: "/dashboard", description: "Go to overview" }]}
      />,
    );

    expect(screen.getByText("Page not found")).toBeInTheDocument();
    expect(screen.getByText("/missing/route")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Dashboard/i })).toHaveAttribute("href", "/dashboard");

    fireEvent.click(screen.getByRole("button", { name: /Back to home/i }));
    expect(onHome).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /Go back/i }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it("triggers onBack when Escape is pressed", () => {
    const onBack = vi.fn();
    render(<NotFound onBack={onBack} />);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onBack).toHaveBeenCalledTimes(1);
  });
});
