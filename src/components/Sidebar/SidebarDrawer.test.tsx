import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Home, Settings } from "lucide-react";
import Sidebar from "./Sidebar";

const sections = [
  {
    title: "Main",
    items: [
      { id: "home", label: "Home", icon: Home },
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
];

const mockViewport = (matches: boolean) => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
};

describe("Sidebar mobile drawer", () => {
  const originalMatchMedia = window.matchMedia;

  beforeEach(() => mockViewport(true));
  afterEach(() => {
    window.matchMedia = originalMatchMedia;
    document.body.style.overflow = "";
  });

  it("opens as a dialog and locks page scroll", () => {
    render(<Sidebar sections={sections} mobileOpen onMobileOpenChange={() => {}} />);

    expect(screen.getByRole("dialog", { name: "Navigation" })).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("closes from the close button, Escape and item selection", () => {
    const onChange = vi.fn();
    render(<Sidebar sections={sections} mobileOpen onMobileOpenChange={onChange} />);

    fireEvent.click(screen.getByRole("button", { name: "Close sidebar" }));
    fireEvent.keyDown(document, { key: "Escape" });
    fireEvent.click(screen.getByText("Settings"));

    expect(onChange).toHaveBeenCalledTimes(3);
    expect(onChange).toHaveBeenNthCalledWith(1, false);
  });

  it("stays inline on wide screens", () => {
    mockViewport(false);
    render(<Sidebar sections={sections} mobileOpen={false} onMobileOpenChange={() => {}} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("Home")).toBeInTheDocument();
  });

  it("works without a navbar through its own mobile bar", () => {
    render(<Sidebar sections={sections} />);

    const drawer = screen.getByRole("dialog", { name: "Navigation", hidden: true });
    expect(drawer.className).toContain("-translate-x-");

    fireEvent.click(screen.getByRole("button", { name: "Open sidebar" }));

    expect(drawer.className).toContain("translate-x-0");
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("hides the mobile bar when the app provides its own trigger", () => {
    render(<Sidebar sections={sections} mobileBar={false} />);

    expect(screen.queryByRole("button", { name: "Open sidebar" })).not.toBeInTheDocument();
  });

  it("keeps the stacked layout with mobileLayout inline", () => {
    render(<Sidebar sections={sections} mobileLayout="inline" />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("Home")).toBeInTheDocument();
  });

  it("renders navHeader content inside the drawer", () => {
    render(
      <Sidebar sections={sections} defaultMobileOpen navHeader={<input aria-label="Search" />} />,
    );

    expect(screen.getByRole("dialog")).toContainElement(
      screen.getByRole("textbox", { name: "Search" }),
    );
  });
});
