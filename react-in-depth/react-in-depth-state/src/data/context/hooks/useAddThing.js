import { useData } from "./useData";

export function useAddThing() {
    const { actions: { addThing } } = useData();
    
    return addThing;
}