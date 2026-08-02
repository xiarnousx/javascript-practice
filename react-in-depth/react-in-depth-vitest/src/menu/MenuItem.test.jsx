import { render, screen, getByRole } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MenuItem } from "./MenuItem";

test("MenuItem render a link in a list item", () => {
    // ARRANGE
    render(<MenuItem label="Blog" href="/blog" />);

    // ASSERT
    const listitem = screen.getByRole("listitem");
    const link = getByRole(listitem, "link");
    expect(link).toHaveAttribute("href", "/blog");
    expect(link).toHaveAttribute("title", "Blog");
    expect(link).toHaveTextContent("Blog");
});