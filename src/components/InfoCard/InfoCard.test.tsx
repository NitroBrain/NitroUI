import { render, screen } from "@testing-library/react";
import { Star } from "lucide-react";
import InfoCard from "./InfoCard";

describe("InfoCard", () => {
  it("renders title and description", () => {
    render(<InfoCard title="Button" description="Button Component description" />);

    expect(screen.getByRole("heading", { name: "Button" })).toBeInTheDocument();
    expect(screen.getByText("Button Component description")).toBeInTheDocument();
  });

  it("renders default badge label", () => {
    render(<InfoCard title="Button" description="Button Component description" />);

    expect(screen.getByText("Component documentation")).toBeInTheDocument();
  });

  it("renders default badge icon", () => {
    const { container } = render(
      <InfoCard
        title="Button"
        description="Button Component description"
      />
    );

    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders custom badge label", () => {
    render(
      <InfoCard
        title="Button"
        description="Button Component description"
        badgeLabel="UI Component"
      />
    );

    expect(screen.getByText("UI Component")).toBeInTheDocument();
    expect(
      screen.queryByText("Component documentation")
    ).not.toBeInTheDocument();
  });

  it("renders custom badge icon", () => {
    const { container } = render(
      <InfoCard
        title="Button"
        description="Button Component description"
        badgeIcon={<Star data-testid="custom-badge-icon" />}
      />
    );

    expect(screen.getByTestId("custom-badge-icon")).toBeInTheDocument();
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("does not render title when title is not provided", () => {
    render(
      <InfoCard description="Button Component description" />
    );

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  it("does not render description when description is not provided", () => {
    render(
      <InfoCard title="Button" />
    );

    expect(
      screen.queryByText("Button Component description")
    ).not.toBeInTheDocument();
  });

  it("renders neither title nor description when they are not provided", () => {
    render(<InfoCard />);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(
      screen.queryByText("Button Component description")
    ).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <InfoCard
        title="Button"
        description="Description"
        className="custom-class"
      />
    );

    expect(container.firstChild).toHaveClass("custom-class");
  });
});
