//**
// logical operator 
// && (and), || (or), ! (not)
//  **/

// use case 1: basic logical operator
/*let a = 10;
let b = 5;
let c = 15; 
console.log(a > b && a < c);  // true
console.log(a > b || a > c);  // true
console.log(!(a > b));  // false     */   

// check giving day is weekday or weekend
/*let day = "Monday"; 
if(day === "Saturday" || day === "Sunday"){
    console.log("It's a weekend " +day);
}   
else{
    console.log("It's a weekday " + day);
}       


let firstname = "John";

if(!firstname) {
    console.log("Name is provided: " + firstname);
}   
else{
    console.log("Name is not provided: " + firstname);
}   

// or operator with falsy value
let username = "aa";
let defaultUsername = "Guest";
let displayName = username || defaultUsername;
console.log(displayName);   // Guest        
console.log(username);   // Guest   */


/// use case turnary operator
let age = 20;
let isAdult = age >= 18 ? "Yes" : "No";
console.log(isAdult);   // Yes  

// hard example
let score = 85;
let grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : score >= 60 ? "D" : "F";
console.log(grade);   // B      
    

