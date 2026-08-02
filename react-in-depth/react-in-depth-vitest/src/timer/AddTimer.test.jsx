import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { expect, vi } from "vitest";
import { AddTimer } from "./AddTimer";

function setup() {
    const onAdd = vi.fn();
    render(<AddTimer onAdd={onAdd} />);
    
    const minutes = screen.getByRole("spinbutton", {name: "minutes"});
    const seconds = screen.getByRole("spinbutton", {name: "seconds"});

    const start = screen.getByRole("button", {name: "Start"});
    
    const user = userEvent.setup();

    return { onAdd, minutes, seconds, start, user };
}

test("AddTimer should invoke callback when submitted", async () => {
    // Arrange
    const { onAdd, user, minutes, seconds, start } = setup();
    
    // Assert
    expect(minutes).toHaveValue(0);
    expect(seconds).toHaveValue(0);

    // Act
    await user.type(minutes, "5");
    await user.type(seconds, "30");

    // Assert
    expect(minutes).toHaveValue(5);
    expect(seconds).toHaveValue(30);

    // Act
    await user.click(start);
    
    // Assert
    const expectedNumber = 5 * 60 + 30;
    expect(onAdd).toHaveBeenCalledWith(expectedNumber);
    expect(minutes).toHaveValue(0);
    expect(seconds).toHaveValue(0);
});