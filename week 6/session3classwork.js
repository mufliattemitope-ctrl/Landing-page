// task 1
let age = 15;

if (age >= 18){
    console.log("you are elegible");
} else{
    console.log(" you are not elegible");
};

// task 2
let number = 6;
let result = number % 2 === 0 ? "even number" :"old number"
console.log(result)

// task 3
let day = "friday"; 

switch(day) {
    case "Monday":
    console.log("start strong");
    break;
    case "friday":
    console.log("Weekend is near");
    break
    case "Sunday":
        console.log("rest day");
        break 
        case "default":
            console.log("normal day")


}
// task 4
console.log("")
let score = 20;
let grade;

if(score >= 80){
    grade ="A"
}else if( score >= 60){
    grade = "B"
}else if(score >=50){
    grade ="C"
}else{
    grade = "F"
}
console.log(`your grade is ${grade}`);
