let form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){
    e.preventDefault();
    
let email = document.getElementById("email");
let password = document.getElementById("password");
let message = document.getElementById("message");

if (email.value ==="" && password.value === ""){
    message.textContent = "please enter your details";

} else {
    message.textContent = "Login Successful";
}

});

let emailInput = document.getElementById("email");
emailInput.addEventListener("input", function(e){
    console.log(e.target.value);
})