// Every type is assignable to `unknown`

// What happens if we intersect string with unknown? It will be string because unknown is the top type

// What happens if we union string with unknown? It will be unknown because unknown is the top type

// Every type has a common top type

// At the very bottom of the type hierarchy is the `never` type. It is the bottom type. It is assignable to every type but no type is assignable to it except itself.

// String & number  = never because there is no value that can be both a string and a number at the same time

// The any type is an everywhere type. It is assignable to every type and every type is assignable to it. It is the top type. 
// It is the only type that can be assigned to any other type without any restrictions.

// Why you should avoid using the any type? Because it defeats the purpose of using TypeScript. 
// It is better to use unknown instead of any because it forces you to do type checking before using the value.