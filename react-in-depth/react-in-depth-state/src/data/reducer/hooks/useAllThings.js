import { useData } from "./useData";

export function useAllThings() {
    const things = useData(({state}) => state.things);
    return things.map(({id}) => id);
}