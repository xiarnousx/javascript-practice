import { useEffect } from "react";
import { Provider } from "react-redux";
import { store, STORAGE_KEY } from "./store";

export function DataProvider({ children }) {
    useEffect(() => {
        return store.subscribe(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().data)));
    }, []);

    return (
        <Provider store={store}>{children}</Provider>
    );
}