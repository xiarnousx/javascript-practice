import { useReducer } from "react";

type State<T> = T[];

type Action = {index: number} & ( {type: "moveUp"} | {type: "moveDown"} | {type: "moveToTop"} | {type: "moveToBottom"})

function reorder<T>(state: State<T>, action: Action): State<T> {
    const newState: T[] = [...state];
    switch(action.type) {
        case "moveUp": {
            if (action.index <= 0 || action.index >= newState.length) return state;
            
            [newState[action.index -1], newState[action.index]] = [newState[action.index], newState[action.index -1]];
            
            return newState;
        }

        case "moveDown": {
            if (action.index < 0 || action.index >= newState.length -1) return state;
            [newState[action.index], newState[action.index + 1]] = [newState[action.index + 1], newState[action.index]];
            
            return newState;
        }

        case "moveToTop": {
            if (action.index <= 0 || action.index >= newState.length) return state;

            const itemToTop = newState.splice(action.index, 1)[0];
            newState.unshift(itemToTop);

            return newState;
        }

        case "moveToBottom": {
            if (action.index < 0 || action.index >= newState.length) {
                return state;
            }

            const itemToBottom = newState.splice(action.index, 1)[0];
            newState.push(itemToBottom);
            
            return newState;
        }

        default:
            return newState;
    }
}

export function useReorderable<T>(intial: State<T>) {
    const [state, dispatch] = useReducer(reorder, intial);

    return {
        list: state,
        moveUp: (index: number) => dispatch({type: "moveUp", index}),
        moveDown: (index: number) => dispatch({type: "moveDown", index}),
        moveToTop: (index: number) => dispatch({type: "moveToTop", index}),
        moveToBottom: (index: number) => dispatch({type: "moveToBottom", index})
    }
}
