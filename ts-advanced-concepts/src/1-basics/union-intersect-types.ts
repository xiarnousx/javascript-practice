type Ratings = [];

// Union Types
// Notification can be either "email", "sms", or "push"
type Notification = "email" | "sms" | "push";

// Intersection Types
type Person = {name: string; age: number};
type Recordable = { recordId: number}

type Employee = Person & Recordable;

const employee: Employee = {
    recordId: 123,
    name: "Alice",
    age: 30,
};