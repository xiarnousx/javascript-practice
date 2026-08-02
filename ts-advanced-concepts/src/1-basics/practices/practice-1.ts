
import type { Expect, Equal } from "../../index.js";



const emails: Set<string> = new Set();

type Book = {
    title: string;
    author: string;
    price: number;
}

const myMap: Map<number, Book> = new Map();

myMap.set(1, {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    price: 10.99,
});


type Order = {
    orderId: number;
    product: string;
    quantity: number;
    price: number;
}
const orderDetails: Order = JSON.parse('{"orderId": 123, "product": "Laptop", "quantity": 2, "price": 999.99}');

type test = Expect<Equal<typeof orderDetails, {
    orderId: number;
    product: string;
    quantity: number;
    price: number;
}>>;

