import { useState, memo, useCallback } from "react";

const Items = memo(({ items, onDelete }) => {
    return (
        <>
            <h2>Todo Items</h2>
            <ul>
                {items.map((todo, index) =>(<li key={index}>{todo} <button onClick={() => onDelete(todo)}>X</button></li>))}
            </ul>
        </>
    );
})

function Todo() {
    const [items, setItems] = useState(["Clean Gutter", "Do Dishes"])
    const [newItem, setNewItem] = useState("")

    const onSubmit = (evt) => {
        setItems((items) => items.concat([newItem]));
        setNewItem("");
        evt.preventDefault();
    }

    const onChange = (evt) => setNewItem(evt.target.value)
    const onDelete = useCallback((item) => setItems((ls) => ls.filter((i) => i !== item)), [])

    return (
        <main>
            <Items items={items} onDelete={onDelete} />
            <form onSubmit={onSubmit}>
                <input value={newItem} onChange={onChange} />
                <button>Add</button>
            </form>
        </main>
    )
}

export default function App() {
    return <Todo />
}