import { useData } from "./useData";

export function useAllThings() {
    const things = useData((store) => store.data.things);

    return things.map(({id}) => id);
}