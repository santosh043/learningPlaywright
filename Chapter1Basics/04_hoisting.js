console.log(myname); // ReferenceError: myname is not defined
var myname = "Santosh"; // variable declaration and initialization
console.log(myname); // Output: Santosh
// after using few commands if we assign a value then only it will be assigned as undefined

// till define and declare value with let TDZ (Temporal Dead Zone) will be there.
// console.log(myage) // we have nor deined varible
// myage = 30 //assigning value to variable without declaration
// console.log(myage) // Output: 30

let myage = 30; // assigning value to variable without declaration
console.log(myage); // Output: 30