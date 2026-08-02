import { useData } from "./useData";

export function useAllThings() {
    const { state: { things } } = useData();

    return things.map(({id}) => id);
}