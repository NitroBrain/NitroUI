import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { Breadcrumbs } from "./Breadcrumbs";

describe("Breadcrumbs", () => {
  it("renders a navigation landmark with the current page marked", () => {
    const { container } = render(
      <Breadcrumbs items={[{ label: "Projects" }, { label: "NitroUI" }]} />,
    );

    expect(screen.getByRole("navigation", { name: /breadcrumb/i })).toBeInTheDocument();
    expect(container.querySelector('[aria-current="page"]')).toHaveTextContent("NitroUI");
  });

  it("renders parent items as links and keeps the last item static", () => {
    render(
      <Breadcrumbs
        items={[
          { label: "Projects", href: "/projects" },
          { label: "NitroUI", href: "/projects/nitroui" },
        ]}
      />,
    );

    expect(screen.getByRole("link", { name: /projects/i })).toHaveAttribute("href", "/projects");
    expect(screen.queryByRole("link", { name: /nitroui/i })).not.toBeInTheDocument();
  });

  it("renders items without a href as buttons", () => {
    const onClick = vi.fn();

    render(<Breadcrumbs items={[{ label: "Projects", onClick }, { label: "NitroUI" }]} />);

    fireEvent.click(screen.getByRole("button", { name: /projects/i }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("supports a custom aria label", () => {
    render(<Breadcrumbs ariaLabel="You are here" items={[{ label: "Home" }]} />);

    expect(screen.getByRole("navigation", { name: "You are here" })).toBeInTheDocument();
  });

  it("applies the contained surface variant", () => {
    const { container } = render(
      <Breadcrumbs variant="contained" items={[{ label: "Home" }, { label: "Docs" }]} />,
    );

    expect(container.querySelector("nav")).toHaveClass("bg-inset");
  });
});
