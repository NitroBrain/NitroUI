import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Navbar from "./Navbar";

describe("Navbar", () => {
  it("renders the logo as a link when logoHref is provided", () => {
    render(
      React.createElement(Navbar, {
        logo: "NitroUI",
        logoHref: "/",
      }),
    );

    const link = screen.getByRole("link", { name: /nitroui/i });
    expect(link).toHaveAttribute("href", "/");
  });

  it("calls onLogoClick when the logo is clicked", () => {
    const onLogoClick = vi.fn();

    render(
      React.createElement(Navbar, {
        logo: "NitroUI",
        logoHref: "/",
        onLogoClick,
      }),
    );

    fireEvent.click(screen.getByRole("link", { name: /nitroui/i }));

    expect(onLogoClick).toHaveBeenCalledTimes(1);
  });

  it("does not render the logo as a link without logoHref", () => {
    render(React.createElement(Navbar, { logo: "NitroUI" }));

    expect(screen.queryByRole("link", { name: /nitroui/i })).not.toBeInTheDocument();
  });

  it("opens the mobile menu", () => {
    render(
      React.createElement(Navbar, {
        items: [{ id: "home", label: "Home", href: "/home" }],
        showMobileToggle: true,
      }),
    );

    const toggle = screen.getByRole("button", { name: /open navigation/i });
    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-label", "Close navigation");
  });

  it("closes the mobile menu when the toggle is clicked again", () => {
    render(
      React.createElement(Navbar, {
        items: [{ id: "home", label: "Home", href: "/home" }],
        showMobileToggle: true,
      }),
    );

    const toggle = screen.getByRole("button", { name: /open navigation/i });
    fireEvent.click(toggle);
    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-label", "Open navigation");
  });

  it("closes the mobile menu on an outside click", () => {
    render(
      React.createElement(Navbar, {
        items: [{ id: "home", label: "Home", href: "/home" }],
        showMobileToggle: true,
      }),
    );

    const toggle = screen.getByRole("button", { name: /open navigation/i });
    fireEvent.click(toggle);
    fireEvent.click(document.body);

    expect(toggle).toHaveAttribute("aria-label", "Open navigation");
  });
});
