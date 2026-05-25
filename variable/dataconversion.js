let val1= "5"
let val2= "5.5"

console.log(`The type of value val1: ${typeof val1}`);   // string
console.log(`The type of value val2: ${typeof val2}`);   // string

console.log("The type of value val1: " + typeof val1);

//convert string to number

// numVal1 = parseInt(val1);   
// numVal2 = parseFloat(val2);


//Unary plus operator can also be used to convert string to number
numVal1 = +val1;   
numVal2 = +val2;    
console.log(`The type of value numVal1: ${typeof numVal1}, and the value is: ${numVal1}`);   // number
console.log(`The type of value numVal2: ${typeof numVal2}, and the value is: ${numVal2}`);  // number      

//convert number to string
let numVal3 = 10;
let numVal4 = 5.5;  
let strVal3 = numVal3.toString();
let strVal4 = numVal4.toString();
console.log(`The type of value strVal3: ${typeof strVal3}, and the value is: ${strVal3}`);   // string
console.log(`The type of value strVal4: ${typeof strVal4}, and the value is: ${strVal4}`);   // string