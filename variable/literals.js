/**
 * String
 * number
 * boolean
 * oject
 * array
 * RegExp
 * null
 * undefined
 * symbol
 * bigint  
 */

// String
let str="Hello";
let str1='Shivam';
let str2=`${str} ${str1}`;
console.log(str2);

// number
let num=10;
let num1=3.14;
console.log(num, num1); 

// boolean
let isTrue=true;
let isFalse=false;
console.log(isTrue, isFalse);

// object
let obj={
    name:"Shivam", 
    age:25,
    city:"Delhi"
};
console.log(obj);           

// array
let arr=[1,2,3,4,5];
console.log(arr);   

// RegExp   
let regex=/^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[A-Za-z]+$/;
console.log(regex);   


//undefinedlet 
let undefinedVar;
console.log(undefinedVar);  


// null
let nullVar=null;
console.log(nullVar);

console.log(`The type of str is: ${typeof str}`);
console.log(`The type of num is: ${typeof num}`);
console.log(`The type of isTrue is: ${typeof isTrue}`);
console.log(`The type of obj is: ${typeof obj}`);
console.log(`The type of arr is: ${typeof arr}`);
console.log(`The type of regex is: ${typeof regex}`);
console.log(`The type of undefinedVar is: ${typeof undefinedVar}`);              
console.log(`The type of nullVar is: ${typeof nullVar}`);




console.log("He" + "llo" + " " + "World" + "!");    // expression 

console.log(10 + 20);    // expression

console.log(5 < 10);    // expression    

console.log(typeof(5 < 10));    // expression   

//function 

function sum(num1, num2) {
    return num1 + num2;
}
console.log(sum(5, 10));    // expression

console.log(typeof sum(5, 10));    // expression