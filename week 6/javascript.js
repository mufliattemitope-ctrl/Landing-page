// part 1
let name = "Temitope";
let age = 25;
let isStudent = false;
let favoriteFood = null;
let school;
let country = "Nigeria"                

console.log(name);
console.log(age);
console.log(isStudent);
console.log(favoriteFood);
console.log(school);

// checking data type using typeof
console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof favoriteFood);
console.log(typeof student);

// part 2 string method
console.log("");
let message = "I love my Mom"

console.log(message.length);
console.log(message.toUpperCase());
console.log(message.includes("hate"));
console.log(message.slice(1,10));

// part 3 arithmetic operation
console.log("");

let number1 = 50;
let number2 = 5;
console.log(number1+number2);
console.log(number1*number2);
console.log(number1-number2);
console.log(number1/number2);


// part 4comparism operators
console.log(""),
console.log(10 < 5);
console.log(2 >= 7);
console.log(5<= 7);
console.log(20=="10");
console.log(20==="20");
console.log(15 != 10);

// part 5 logical operators
console.log("");
console.log(20>2 && 10>4);
console.log(10>20 && 2>5);
console.log(30>40 || 10>5);
console.log(7<4 || 10<3);
// reverse
console.log(! 20>10);

// part6 mini chanllenge
console.log("");
console.log(`My name is ${name}, i am ${age} years old, I am from ${country},`);
console.log(`${age} > 18`)
console.log(" you are an adult")

// bonus
console.log("") 
console.log(age > 18 && country === "Nigeria");
