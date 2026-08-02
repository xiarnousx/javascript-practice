import {useState} from "react";

// Unidirectional flow from parent to children
// props drilling
export function Switch()
{
    const [on, setOn] = useState(false);

    return (
        <>
            <p>{ on ? 'On' : 'Off' }</p>
            <button onClick={(e) => setOn(on => !on)}>Switch</button>
        </>
    )
}

export function SwitchForm() {
    const [on, setOn] = useState(false);

    return (
        <SwitchDumb on={on} onToggle={setOn} />
    )
}

export function SwitchDumb({on, onToggle}) {
    // lift state up
    // down side props drilling
    return (
        <>
            <p>{ on ? 'On' : 'Off' }</p>
            <button onClick={(e) => onToggle(on => !on)}>Switch</button>
        </>
    )
}