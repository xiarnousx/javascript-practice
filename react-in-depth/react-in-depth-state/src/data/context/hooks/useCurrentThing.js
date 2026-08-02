import { useData } from "./useData";

export function useCurrentThing() {
    const { state: { currentThing }} = useData();

    return currentThing;
}