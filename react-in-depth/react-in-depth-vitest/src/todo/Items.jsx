export function Items({items, onDelete}) {
    return (
        <>
            <h2>Todo Item</h2>
            <ul>
                {items.map((todo) => (
                    <li key={todo}>
                        {todo}
                        <button title={`Delete ${todo}`} onClick={() => onDelete(todo)}>
                            <span aria-hidden>x</span>
                        </button>
                    </li>
                ))}
            </ul>
        </>
    )
}