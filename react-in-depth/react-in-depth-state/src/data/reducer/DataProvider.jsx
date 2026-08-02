import { useEffect, useMemo, useReducer } from "react";
import { v4 as uuid } from "uuid";
import { produce } from "immer";
import { DataContext } from "./DataContext";


const STORAGE_KEY = "100-things-reducer";
const INITIAL_STATE = JSON.parse(localStorage.getItem(STORAGE_KEY)) || { things: [], currentThing: null };

const reducers = {
    addThing: produce((draft, { payload: name }) => {
        draft.things.push({ id: uuid(), name, done: [] });
    }),

    seeThing: produce((draft, { payload: newThing }) => {
        draft.currentThing = newThing;
    }),

    seeAllThings: produce((draft) => {
        draft.currentThing = null;
    }),

    removeThing: produce((draft, { payload: id}) => {
        const index = draft.things.findIndex((thing) => thing.id === id);
        if (index === -1) return;

        draft.things.splice(index, 1);

        if (id === draft.currentThing) {
            draft.currentThing = null;
        }
    }),

    doThing: produce((draft, {payload: id}) => {
        const thing = draft.things.find((thing) => thing.id === id);
        thing.done.push(Date.now());
    }),

    undoThing: produce((draft, {payload:{id, index}}) => {
        const thing = draft.things.find((thing) => thing.id === id);
        thing.done.splice(index, 1);
    }),
};

function reducer(state, action) {
    const handler = reducers[action.type];
    return handler ? handler(state, action) : state;
}

export function DataProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

    useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(state)), [state]);

    // below convert reducer's dispatch into actions
    // we enumarate from reducers keys map over each key 
    // create a dispatch function with key and payload
    // memoize the object
    const actions = useMemo(() => Object.fromEntries(
        Object.keys(reducers).map((type) => [type, (payload) => dispatch({ type, payload })])
    ), [dispatch]);

    const value = {state, actions};

    return (<DataContext.Provider value={value}>{children}</DataContext.Provider>)
}