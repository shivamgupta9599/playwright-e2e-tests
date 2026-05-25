/* 
Falsevalue
1.false
2.undefined
3.null
4.0
5.NaN
6.""
*/  

let val = 1;

if(val){
    console.log("This is true");
}
else{    console.log("This is false");
}

let val2 = 5 + undefined;
console.log(val2);   // NaN 

let val3 = 5 + null;        
console.log(val3);   // 5

let val4 = 5 + false;       
console.log(val4);   // 5           
let val5 = 5 + true;        
console.log(val5);   // 6       



let day = "Monday";
console.log(day);   // Monday
console.log(day.toUpperCase());   // MONDAY
