let username = "dev1";
let password = "1234";
let isAuthenticated =  false;

if (username === "dev" && password === "1234") {
    isAuthenticated = true;
    console.log("Login successful!");
}   else if (username === "dev") {
    console.log("Incorrect password.");
}
else{
    console.log("User not found.");
}