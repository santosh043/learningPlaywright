

var x = 10; // global scope
console.log(x);

//defining a function to demonstrate function 
function example() 
{
   console.log("Hello welcome to var example"); 
   var x = 20; // Local scope
    console.log(x); 
   if (true) 
   {
   var x = 30; // block scope
   console.log(x); 
   }
   console.log("F ->",x); 
}

example(); 

let y = 40; // global scope
console.log(y);

//function definition
function example2()
{
     console.log("Hello welcome to let example"); 
    let y = 50; // local scope
    console.log(y);

 if (true) 
   {
   let y = 60; // block scope
   console.log(y); 
   }
   console.log("F ->",y); 

}
// calling the function
 example2()

 