import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import axios from "axios";
import {  expect, it, vi } from "vitest";
import { StarshipList } from "./StarshipList";

vi.mock("axios", () => ({
    default: { get: vi.fn() }
}));

describe("StarshipList component", () => {
    it("should initially be in a loading state while fetching", () => {
        // Arrange
        axios.get.mockImplementationOnce(() => new Promise(() => {}));
        render(<StarshipList />);

        // Assert
        const heading = screen.getByRole("heading", {name: "Loading..."});
        expect(heading).toBeInTheDocument();
    });

    it("should show an error message on failure", async () => {
        // Arrange
        axios.get.mockImplementationOnce(() => Promise.reject({message: "Request failed"}));
        render(<StarshipList />);

        // Assert
        const title = await screen.findByRole("heading", {name: "Error: Request failed"});
        expect(title).toBeInTheDocument();
    });

    it("should show a list of ships when all goes well", async() => {
        // Arrange
        axios.get.mockImplementationOnce(() => Promise.resolve({ data: {results: [{name: "Tardis", url: "/tardis"}]}}));
        render(<StarshipList />);

        // Assert
        const heading = await screen.findByRole("heading", {name: "List of Starships:"});
        expect(heading).toBeInTheDocument();
        const firstName = screen.getByRole("cell", {name: "Tardis"});
        expect(firstName).toBeInTheDocument()
    })
});