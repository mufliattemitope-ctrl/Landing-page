let age = Number(prompt ("enter your age"))
if (age < 13){
    console.log( "you are a child");
} else if (age >= 13 && age <= 17){
    console.log("you are a teenager");
} else{
    console.log("you are an adult");
};
console.log("")
// 
let num = Number(prompt("enter number"));
if ( num % 2 === 0){
    console.log(num + " is even");
}else {
    console.log(num + " is old");
}

let number = Number(prompt("enter a number:"));

if (number % 3 === 0 && number % 5=== 0){
    console.log("fizzbuzz");
} else if(number % 3 === 0){
    console.log("fizz");
} else if (number % 5 === 0){
    console.log("buzz");
} else{
    console.log(number);
}