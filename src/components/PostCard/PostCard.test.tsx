import { fireEvent, render, screen } from "@testing-library/react";
import PostCard from "./PostCard";

describe("PostCard", () => {
  it("renders the title and description", () => {
    render(
      <PostCard
        title="Starter"
        description="A simple card"
        views={0}
        date="2026-08-18T10:00:00Z"
      />,
    );

    expect(screen.getByRole("heading", { name: "Starter" })).toBeInTheDocument();
    expect(screen.getByText("A simple card")).toBeInTheDocument();
  });

  it("renders the formatted view count", () => {
    render(<PostCard title="Starter" views={1500} date="2026-08-18T10:00:00Z" />);

    expect(screen.getByText("1.5K Views")).toBeInTheDocument();
  });

  it("renders tags when provided", () => {
    render(
      <PostCard
        title="Starter"
        views={10}
        tags={["React", "TypeScript"]}
        date="2026-08-18T10:00:00Z"
      />,
    );

    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
  });

  it("does not render the description when it is not provided", () => {
    render(<PostCard title="Starter" views={10} date="2026-08-18T10:00:00Z" />);

    expect(screen.queryByText("A simple card")).not.toBeInTheDocument();
  });

  it("renders the image when imageUrl is provided", () => {
    render(
      <PostCard
        title="Starter"
        views={10}
        imageUrl="https://example.com/image.jpg"
        date="2026-08-18T10:00:00Z"
      />,
    );

    expect(screen.getByRole("img", { name: "Starter" })).toHaveAttribute(
      "src",
      "https://example.com/image.jpg",
    );
  });

  it("does not render the image when imageUrl is not provided", () => {
    render(<PostCard title="Starter" views={10} date="2026-08-18T10:00:00Z" />);

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders children", () => {
    render(
      <PostCard title="Starter" views={10} date="2026-08-18T10:00:00Z">
        <button>Read more</button>
      </PostCard>,
    );

    expect(screen.getByRole("button", { name: "Read more" })).toBeInTheDocument();
  });
  it("shows a placeholder when the image fails to load", () => {
    render(<PostCard title="Starter" imageUrl="https://example.com/broken.jpg" />);

    fireEvent.error(screen.getByRole("img", { name: "Starter" }));

    expect(screen.queryByRole("img", { name: "Starter" })).not.toBeInTheDocument();
  });
});
