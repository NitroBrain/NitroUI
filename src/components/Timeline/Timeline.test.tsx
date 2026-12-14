import React from "react";
import { render, screen } from "@testing-library/react";
import { Timeline } from "./Timeline";

describe("Timeline", () => {
  it("renders titles, descriptions, and timestamps", () => {
    render(
      <Timeline
        items={[
          {
            id: "1",
            title: "Project initialized",
            description: "Scaffolded the workspace.",
            timestamp: "Today",
          },
        ]}
      />,
    );

    expect(screen.getByText("Project initialized")).toBeInTheDocument();
    expect(screen.getByText("Scaffolded the workspace.")).toBeInTheDocument();
    expect(screen.getByText("Today")).toBeInTheDocument();
  });

  it("renders the current badge for ongoing entries", () => {
    render(<Timeline items={[{ id: "1", title: "Current role", current: true }]} />);

    expect(screen.getByText("Current")).toBeInTheDocument();
  });

  it("supports a custom current label", () => {
    render(
      <Timeline
        items={[{ id: "1", title: "Current role", current: true, currentLabel: "Present" }]}
      />,
    );

    expect(screen.getByText("Present")).toBeInTheDocument();
  });

  it("marks the current entry for assistive technology", () => {
    render(<Timeline items={[{ id: "1", title: "Current role", current: true }]} />);

    expect(screen.getByText("Current role").closest("li")).toHaveAttribute("aria-current", "true");
  });

  it("renders subtitles, bullets, and tags", () => {
    render(
      <Timeline
        items={[
          {
            id: "1",
            title: "Full-Stack Engineer",
            subtitle: "NitroBrain",
            meta: "Remote",
            bullets: ["Built the design system.", "Shipped developer tools."],
            tags: ["TypeScript", "React"],
          },
        ]}
      />,
    );

    expect(screen.getByText("NitroBrain")).toBeInTheDocument();
    expect(screen.getByText("Remote")).toBeInTheDocument();
    expect(screen.getByText("Built the design system.")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("renders custom content", () => {
    render(
      <Timeline
        items={[
          {
            id: "1",
            title: "Release",
            content: <a href="/changelog">Read the changelog</a>,
          },
        ]}
      />,
    );

    expect(screen.getByRole("link", { name: /read the changelog/i })).toBeInTheDocument();
  });
});
