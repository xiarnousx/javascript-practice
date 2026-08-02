import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { WhereAmI } from "./WhereAmI";

function setup() {
    const mockAPI = vi.fn();
    global.navigator.geolocation = {getCurrentPosition: mockAPI};
    render(<WhereAmI />);

    const button = () => screen.getByRole("button");
    const heading = () => screen.getByRole("heading");

    const user = userEvent.setup();

    return {mockAPI, button, heading, user};
}

describe("WhereAmI component", () => {
    test("should show the coordinates if the user allows it", async () => {
        // Arrange
        const { mockAPI, button, heading, user } = setup();
        mockAPI.mockImplementationOnce((success, error) => success({coords:{latitude: 55, longitude: 12}}));

        // Act
        await user.click(button());

        // Assert
        expect(heading()).toHaveTextContent("Coordinates: 55, 12")
    });

    test("Should show an error if user does not allow access", async () => {
        // Arrange
        const { mockAPI, button, heading, user } = setup();
        mockAPI.mockImplementationOnce((success, error) => error({ message: "User denied access"}));

        // Act
        await user.click(button());

        // Assert
        expect(heading()).toHaveTextContent("Error: User denied access");
    });
});