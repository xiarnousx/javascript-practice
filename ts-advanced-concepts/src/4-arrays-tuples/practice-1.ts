import type { Equal, Expect } from "../index.js";

type FetchArticleResult = [Error |undefined, unknown?];

export const fetchArticle = async (): Promise<FetchArticleResult> => {
  const res = await fetch("some.dummy.url/api/article");

  if (!res.ok) {
    return [new Error("Fetching article failed.")];
  }

  const article = await res.json();

  return [undefined, article];
};

const example = async () => {
  const [error, article] = await fetchArticle();

  type Tests = [
    Expect<Equal<typeof error, Error | undefined>>,
    Expect<Equal<typeof article, unknown>>
  ];
};
//--- ------------------------------------------------------
export type AppendStep<Pipeline extends any[], NewStep> = [...Pipeline, NewStep];

// Test cases to validate the AppendStep utility type

// Test 1: Append a new step "save" to a pipeline containing "fetch" and "process".
type result1 = AppendStep<["fetch", "process"], "save">;
// Expected result1 to be ["fetch", "process", "save"]
type test1 = Expect<Equal<result1, ["fetch", "process", "save"]>>;

// Test 2: Append a step "initialize" to an empty pipeline.
type result2 = AppendStep<[], "initialize">;
// Expected result2 to be ["initialize"]
type test2 = Expect<Equal<result2, ["initialize"]>>;

//--- ------------------------------------------------------

export type ConvertTupleToArray<T extends unknown[]> = T[number][];

type result3 = ConvertTupleToArray<[number, string, boolean]>;
// Expect result1 to be (number | string | boolean)[] since the elements of the tuple are converted to an array type
type check1 = Expect<Equal<result3, (number | string | boolean)[]>>;

type result4 = ConvertTupleToArray<[]>;
// Expect result2 to be never[] since the tuple is empty
type check2 = Expect<Equal<result4, never[]>>;

type result5 = ConvertTupleToArray<["A"] | ["B"] | ["C"]>;
// Expect result3 to be ("A" | "B" | "C")[] since the elements of the union of tuples are converted to an array type
type check3 = Expect<Equal<result5, ("A" | "B" | "C")[]>>;

//-- ---------------------------------------------------------

type NonEmptyArray<T> = [T, ...T[]]; // not empty array

// Type Guard
export function isNonEmpty<A>(arr: A[]): arr is NonEmptyArray<A> {
  return arr.length > 0;
}

function myFunction(arr: string[]) {
  return arr;
}

const myArray = ["1"];

if (isNonEmpty(myArray)) {
  myFunction(myArray);
}