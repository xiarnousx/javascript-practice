// context is backedup by useState
import { useState, createContext, useContext } from 'react';

const DarkModeContext = createContext();

export default function App() {
    const [isDarkMode, setDarkMode] = useState(false);

    return (
        <DarkModeContext.Provider value={{ isDarkMode, setDarkMode }}>
            <Body />
            <Toggle />
        </DarkModeContext.Provider>
    )
}

function Toggle() {
    const {isDarkMode, setDarkMode} = useContext(DarkModeContext);

    return (
        <>
            <button onClick={(e) => setDarkMode((state) => !state)}>Toggle</button>
        </>
    )
}

function Body() {
    const {isDarkMode, _} = useContext(DarkModeContext)

    const style={
        background: isDarkMode ? 'black' : 'white',
        color: isDarkMode ? 'white' : 'black',
    }
    return (
        <p style={style}>
            Hello
        </p>
    )
}