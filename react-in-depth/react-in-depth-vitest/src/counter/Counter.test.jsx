import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { Counter } from "./Counter";
import { expect, test } from "vitest";

function setup(start) {
    const { rerender } = render(<Counter start={start} />);
    const getCounter = (val) => screen.getByRole("heading", {name: `Counter: ${val}`});
    const increment = screen.getByRole("button", {name: "Increment"});
    const decrement = screen.getByRole("button", {name: "Decrement"});
    const user = userEvent.setup();

    return {
        getCounter,
        increment,
        decrement,
        user,
        rerender: (newStart) => render(<Counter start={newStart} />)
    }
}

test("Counter should start at the given value", () => {
    // Arrange
    const { getCounter } = setup(10);

    // Assert
    expect(getCounter(10)).toBeInTheDocument();
});

test("Counter should start at 0 if no value is given", () => {
    // Arrange
    const { getCounter } = setup();

    // Assert
    expect(getCounter(0)).toBeInTheDocument();
});

test("Counter should increment when button is clicked", async () => {
    // Arrange
    const { getCounter, increment, user} = setup();

    // Act
    await user.click(increment);

    // Assert
    expect(getCounter(1)).toBeInTheDocument();
});

test("Counter should not update value if passed start property changes", () => {
    // Arrange
    const { getCounter, rerender } = setup(10);
    // Act
    rerender(20);
    // Assert
    expect(getCounter(10)).toBeInTheDocument();
});