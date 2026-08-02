// Object Types example
type ProductDetails = {
    title: string;
    inStock: boolean;
}

// Record Types example
type ConfigSettings = {
    [setting: string]: number;
}

// Tuple Types example fixed length array
type LogEntry = [timestamp: Date, level: "info" | "warning" | "error", message: string];

// Array Types example
// all elements in the array must be of the same type
type Ratings = number[];