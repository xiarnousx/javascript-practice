import { useState } from "react";

export function Counter({ start = 0}) {
    const [counter, setCounter] = useState(start);
    const update = (delta) => () => setCounter((val) => val + delta);

    return (
        <main>
            <h1>Counter: {counter}</h1>
            <button onClick={update(1)}>Increment</button>
            <button onClick={update(-1)}>Decrement</button>
        </main>
    )
}