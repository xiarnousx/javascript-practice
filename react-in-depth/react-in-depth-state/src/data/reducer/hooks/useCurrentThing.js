import { useData } from "./useData";

export function useCurrentThing() {
    const currentThing = useData(({state:{currentThing}}) => currentThing);
    return currentThing;
}
