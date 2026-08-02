import { useEffect, useRef, useState } from "react";

function Rerenderable(count) {
    const isFirst = useRef(true);

    useEffect(()=> {isFirst.current = false}, []);

    const style = { color: isFirst.current ? "red" : "blue"}
    const text = isFirst.current ? "First render" : "Not first render"

    return <p style={style}>{text}</p>
}

function RerenderWithouPropsChange() {
    const [,setCount] = useState(0);
    return (
        <div>
            <button onClick={() => setCount((c) => (c +1)) } >Click To Rerender</button>
            <Rerenderable />
        </div>
    )
}

function NoRerenderWithPropsChange() {
    const count = useRef(0);

    return (
        <div>
            <button onClick={() => count.current++}>Click To Rerender</button>
            <Rerenderable count={count.current} />
        </div>
    );
}

export default function App() {
    return (
        <main>
            <h4>Re-renders without changing properties</h4>
            <RerenderWithouPropsChange />
            <h4>No Rerender with changing properties</h4>
            <NoRerenderWithPropsChange />
        </main>
    );
}