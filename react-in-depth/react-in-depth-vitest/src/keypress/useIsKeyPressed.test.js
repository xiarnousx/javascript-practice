import { renderHook } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useIsKeyPressed } from "./useIsKeyPressed";
import { expect, test } from "vitest";

test("useIsKeyPressed should react to the target key and only that key", async () => {
    // Arrange
    const { result } = renderHook(() => useIsKeyPressed('h'));
    const user = userEvent.setup();

    // Assert
    expect(result.current).toBe(false);
    
    // Act
    await user.keyboard("{f>}");
    // Assert
    expect(result.current).toBe(false);

    // Act 
    await user.keyboard("{h>}");
    // Assert
    expect(result.current).toBe(true);

    // Act
    await user.keyboard("{/f}");
    // Assert
    expect(result.current).toBe(true);

    // Act
    await user.keyboard("{/h}");
    // Assert
    expect(result.current).toBe(false);
});