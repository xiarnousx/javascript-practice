import type { Expect, Equal } from "../../index.js";

async function fetchServerVersion(): Promise<number>{
    const response = await fetch("https://api.example.com/v");
    const data = await response.json();
    return data
}

const example = async () => {
    const version = await fetchServerVersion();

    type test = Expect<Equal<typeof version, number>>;
}

//--- ---------------------------------------------------------
function applyTheme(theme: "dark" | "light") {
    console.log(`Applying ${theme} theme...`);
}

applyTheme("dark"); // Valid
applyTheme("light"); // Valid
//applyTheme("blue"); // Error: Argument of type '"blue"' is not assignable to parameter of type '"dark" | "light"'.

//--- ---------------------------------------------------------

function getByIndex<T, U>(index: number, first: T, second: U): T | U {
    return index === 0 ? first : second;
}

const result1 = getByIndex<string, string>(0, "Hello", "World"); // result1 is of type string
type test1 = Expect<Equal<typeof result1, string>>;

//--- ---------------------------------------------------------


function buildResponse<T, U>(base: T, data: U): T & U {
    return {...base, ...data};
}

const response = buildResponse({ status: "success" }, { data: [1, 2, 3] });
type test2 = Expect<Equal<typeof response, { status: string } & { data: number[] }>>;

//--- ---------------------------------------------------------

let accumlator: ((value: number) => number) & { reset: () => void };
let total = 0

function accumulatorFunction(value: number): number {
    total += value;
    return total;
}

accumulatorFunction.reset = function(): void {
    total = 0;
    console.log("Accumulator reset.");
}

accumlator = accumulatorFunction;

//--- ---------------------------------------------------------