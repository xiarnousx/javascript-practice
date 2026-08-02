import React, { useEffect, useRef, useState } from "react";

function Controlled({value, onChange}) {
    return (
        <div><input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder="controlled input..." /></div>
    )
}

function UnController() {
    const inputRef = userRef();
    const handleSubmit = () => {
        alert('uncontrolled '+ inputRef.current.value)
    }
    return (
        <div>
            <input type="text" ref={inputRef} placeholder="uncontrolled input..." />
            <button onClick="handleSubmit">Click Here</button>
        </div>
    )
}

function Smart() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        setTimeout(() => {
            setUsers(['Alice', 'Bob', 'Charlie']);
        }, 1000)
    }, []);


    return (
        <>
            <h2>Smart Component</h2>
            {users.length === 0 ? <p>Loading...</p> : <Dumb users={users} />}
        </>
    )

}

function Dumb({users}) {

    return (
        <>
            <ul>{users.map(user => (<li key={user}>{user}</li>))}</ul>
        </>
    )
}

function HookCounter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log('loading data from server');
        console.log('component clicks number:', count);
    }, []);

    useEffect(() => {
        console.log('count has changed')
    }, [count]);

    useEffect(() => {
        return () => console.log('cleanup unmount!')
    }, [])

    return (
        <div>
            <p>The current count {count}</p>
            <button onClick={() => setCount((count) => count + 1)}>Increment</button>
        </div>
    )
}

class ClassCounter extends React.Component
{
    constructor(props) {
        super(props);
        this.state = { count: 0 };
    }

    componentDidMount() {
        console.log('loading data from server');
        console.log('class clicks number:', this.state.count);
    }

    componentDidUpdate(prevProps, prevState) {
        if (this.state.count != prevState.state.count) {
            console.log('the count has changed');
        }
    }

    componentWillUnmount() {
        console.log('clean up unmount!!!')
    }

    render() {
        return (
            <div>
                <p>The class count {this.state.count}</p>
                <button onClick={() = > this.setState({count: this.state.count + 1})}>Increment</button>
            </div>
        )
    }

}