import { useState, useMemo, useCallback, memo } from "react";

function A() {
    const [count, setCount] = useState(0);
     console.log('renndering A');
    const numbers = [100, 5, -2, 56, 100];
    const sorted = useMemo(() => {
        console.log('sorting numbers');
        return [...numbers].sort((a, b) => b - a);
    }, []);
    const cb = useCallback(() => console.log('I am a cb'), [])
    return (
        <>
            <B count={count}/>
            <C cb={cb}/>
            {sorted.map((i, index) => <p key={index}>{i}</p>)}
            <button onClick={(e) => setCount((c) => c+1)}>count: {count}</button>
        </>
    )
}

// no need for memo since it's dependent on passed in count
const B = memo(({ count }) => {
    console.log('renndering B')
    return <h1>B {count}</h1>
});

const C = memo(({cb}) => {
    cb();
    console.log('rendering c');
    return <h1>C</h1>
})



export  function AppOptimize() {
    return (
        <A />
    );
}