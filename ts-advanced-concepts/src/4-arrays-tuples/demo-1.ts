function logMessage(messages: readonly string[]): void {
    for (const message of messages) {
        console.log(message);
    }
    messages.push("New message"); // Error: Cannot assign to 'push' because it is a read-only property.
}

function logMessage2(messages: ReadonlyArray<string>): void {
    for (const message of messages) {
        console.log(message);
    }
    messages.push("New message"); // Error: Cannot assign to 'push' because it is a read-only property.
}

type NameParts = readonly[string, string, string];
const myName: NameParts = ["John", "F.", "Kennedy"];

const unsafeFunction = (nameParts: string[]) => {
    nameParts.pop(); // This is allowed, but it mutates the original array
    nameParts.pop(); // This is allowed, but it mutates the original array
    nameParts.pop(); // This is allowed, but it mutates the original array
}
//
// @ts-ignore
unsafeFunction(myName); // This will cause an error because myName is a tuple and cannot be mutated in this way

type TupleExample = [1, 2, 3, 4, 5];
type TupleLength = TupleExample["length"]; // This will be 5, as TupleExample is a tuple of length 5
type NextIndex<T extends unknown[]> = [...T, unknown]["length"];
type test = NextIndex<TupleExample>; // This will be 6, as TupleExample is a tuple of length 5