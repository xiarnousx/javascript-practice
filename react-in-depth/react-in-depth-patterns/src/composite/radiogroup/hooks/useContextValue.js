import { useState } from "react";
// extracting component logic to it's own hook is called summary pattern
export function useContextValue({ name, onChange }) {
    const [selectedValue, setSelectedValue] = useState("");

    const handleChange = (value) => {
        setSelectedValue(value);
        if(onChange) {
            onChange(value);
        }
    }

    return {name, selectedValue, onChange: handleChange}
}