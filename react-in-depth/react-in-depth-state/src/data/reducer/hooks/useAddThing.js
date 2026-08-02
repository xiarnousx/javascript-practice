import { useData } from "./useData";

export function useAddThing() {
  const addThing = useData(({ actions }) => actions.addThing);
  return addThing;
}