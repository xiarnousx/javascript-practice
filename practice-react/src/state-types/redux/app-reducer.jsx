import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggle } from './darkModeSlice';

function Toggle() {
    const dispatch = useDispatch();

    return (
        <button onClick={() => dispatch(toggle())}>Toggle</button>
    )
}

function Body() {
    const isDarkMode = useSelector(state => state.darkMode.value)

    const style={
        background: isDarkMode ? 'black' : 'white',
        color: isDarkMode ? 'white' : 'black',
    }
    return (
        <p style={style}>
            Hello Redux
        </p>
    )
}

export default function App() {
    return (
        <>
            <Body />
            <Toggle />
        </>
    )
}