import { List } from 'react-window';

const items = Array.from({length: 10000}, (_, i) => `Item ${i+1}`);

function Row({ index, style, items }) {
    console.log(items[index]);
    return <ul style={style}>{items[index]}</ul>
}
function VL() {
    return (
        <>
            <h3>This is List:</h3>
            <div style={{height: 300, border:"2px solid black"}}>
            <List
                rowComponent={Row}
                rowCount={items.length}
                rowHeight={25}
                rowProps={{ items }}
            />
            </div>
        </>
    )
}

export function AppVL() {
    return <VL />
}