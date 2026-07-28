//  task 1
function greet(name){
    return `hello, ${name} `;
}
    console.log(greet("Mufliah"));


// task 2
function addnumber(num1,num2){
    return num1 +num2
}
let result = addnumber(20,15);
console.log(result);


// task 3
let fruits = ["lemon", "watermelon","pineapple"]
console.log(fruits[0]);
console.log(fruits.length);

// task 4
fruits.push("banana");
console.log(fruits);
fruits.pop();
console.log(fruits);

// task 5

fruits.forEach(function(fruit){
    console.log(fruit)
});

// task 6
if(fruits.includes("apple")){
    console.log("found")
}else {
    console.log("not found")
}


