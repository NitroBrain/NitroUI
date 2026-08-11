import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Modal from "./Modal";

describe("Modal", () => {
  it("renders the dialog and closes on Escape", () => {
    const handleClose = vi.fn();

    render(
      React.createElement(Modal, {
        isOpen: true,
        onClose: handleClose,
        title: "Confirm action",
        children: "Modal body",
      }),
    );

    expect(screen.getByRole("dialog", { name: /confirm action/i })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });

    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
