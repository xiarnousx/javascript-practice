import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { Items } from "./Items";

test("Items should call onDelete callback when item is deleted", async () => {
    // Arrange
    const items = ["Item A", "Item B"];
    const mockDelete = vi.fn();
    render(<Items items={items} onDelete={mockDelete} />);

    // Act
    const user = userEvent.setup();
    const secondItemDelete = screen.getByRole("button", {name: "Delete Item B"});
    await user.click(secondItemDelete);

    // Assert
    expect(mockDelete).toHaveBeenCalledWith("Item B");
});