import { useContext, useState, createContext, memo } from 'react';
const DarkModeContext = createContext({}); // #1 context initialization

function DarkModeProvider({ children }) {
    const [isDarkMode, setDarkMode] = useState(false); //#6 we define our values to go into context
    const toggleDarkMode = () => setDarkMode((v) => !v); //#6

    const contextValue = {isDarkMode, toggleDarkMode}; //#7 these to values are placed in a single object
    // #8 we pass single object as the value for our context provider
    return (
        <DarkModeContext.Provider value={contextValue}>{children}</DarkModeContext.Provider>
    );
}

function Button({children, ...rest}) {
    const {isDarkMode} = useContext(DarkModeContext); //#2 we are using is dark mode form context

    const style = {
        backgroundColor: isDarkMode ? "#333" : "#ccc",
        border: "1px solid",
        color: "inherit",
    };

    return (
        <button style={style} {...rest}>{children}</button>
    );
}

function ToggleButton() {
    const { toggleDarkMode } = useContext(DarkModeContext); //#3 we are using the toggleDarkMode function
    return <Button onClick={toggleDarkMode}>Toggle Mode</Button>
}

const Header = memo(function Header(){
    const style = {
        padding: "10px 5px",
        borderBottom: "1px solid",
        marginBottom: "10px",
        display: "flex",
        gap: "5px",
        justifyContent: "flex-end",
    };

    return (
        <header style={style}>
            <Button>Product</Button>
            <Button>Services</Button>
            <Button>Pricing</Button>
            <ToggleButton />
        </header>
    );
});

const Main = memo(function Main() {  // #4 memoize main component
    const { isDarkMode } = useContext(DarkModeContext) //#5 we use isDarkMode from context

    const style = {
        color: isDarkMode ? "white" : "black",
        backgroundColor: isDarkMode ? "black" : "white",
        margin: "-8px",
        minHeight: "100vh",
        boxSizing: "border-box"
    };

    return (
        <main style={style}>
            <Header />
            <h1 style={{color: isDarkMode ? "white" : "black"}}>Welcome to our business site!</h1>
        </main>
    );
});

export default function App() {
    return (
        <DarkModeProvider>
            <Main />
        </DarkModeProvider>
    )
}