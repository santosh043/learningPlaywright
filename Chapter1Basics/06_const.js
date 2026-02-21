// console.log(MAX_RETRIES); //TDZ (Temporal Dead Zone) error
const MAX_RETRIES = 5;
console.log(MAX_RETRIES); // Output: 5

// const variables cannot be reassigned
 MAX_RETRIES = 10; // TypeError: Assignment to constant variable.

// const MAX_RETRIES = 40; // SyntaxError: Identifier 'MAX_RETRIES' has already been declared
console.log(MAX_RETRIES); 