
const button = document.getElementById("bnt");
const message = document.getElementById("message");

let name = " Mufliah";
let country = "Nigeria";

button.addEventListener("click",function(){
    message.textContent = `hello, my name is ${name} from ${country}`;
    button.textContent = `clicked`;
    console.log(`my name is ${name} and i am fron ${country}`)
});