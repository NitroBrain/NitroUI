import { render, screen } from "@testing-library/react";
import Footer from "./Footer";

describe("Footer", () => {
  describe("rendering", () => {
    it("renders the brand", () => {
      render(<Footer brand="NitroUI" />)

      const expected = "NitroUI";

      expect(screen.getByText(expected))
    });

    it("renders the description", () => {
      const expected = "Minimal modern React component library with a built-in documentation dashboard."

      render(<Footer description=" Minimal modern React component library with a built-in documentation dashboard. " />)

      expect(screen.getByText(expected))
    });
  });

  describe("social links", () => {
    it("renders social links when provided", () => {
      render(
        <Footer
          socials={[
            { label: "GitHub", href: "https://github.com" },
          ]}
        />,
      );

      expect(screen.getByRole("link", { name: "GitHub" }))
        .toHaveAttribute("href", "https://github.com");
    });


    it("does not render social links when none are provided", () => {
      render(<Footer />);

      expect(
        screen.queryByRole("link", { name: "GitHub" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("navigation", () => {
    it("renders navigation links", () => {
      const footerSections = [
        {
          title: "Product",
          links: [
            { label: "Components", href: "/components" },
            { label: "Documentation", href: "/docs" },
            { label: "Changelog", href: "/changelog" },
          ],
        },
      ]

      render(<Footer sections={footerSections} />)

      expect(screen.getByText("Components")).toBeInTheDocument();
    });
  });

  describe("customization", () => {
    it("applies the selected variant", () => {
      render(<Footer variant="bordered" />)
      expect(screen.getByRole("contentinfo")).toHaveClass("border")
    });

    it("applies the minimal variant", () => {
      render(<Footer variant="minimal" />)
      expect(screen.getByRole("contentinfo")).not.toHaveClass("border")
    });
  });
});
