// Comparison operators
// > Greater than
// < Less than
// >= Greater than or equal to
// <= Less than or equal to 

console.log(a > b); // false
console.log(a < b); // true
console.log(a >= b); // false          
console.log(a <= b); // true
console.log(5 == "5"); // true (loose equality, type coercion)
console.log(5 === "5"); // false (strict equality, no type coercion)
console.log(5 != "5"); // false (loose inequality, type coercion) 5 = int "5" = string 
console.log(5 !== "5"); // true (strict inequality, no type coercion) 5 = int "5" = string

// == loose check we will check only value 
// === strict check we will check value and type both