let button = document.getElementById("learn");
let text = document.getElementById("text");

button.onclick=function(){
    text.textContent ="you are in the right place";
    text.style.color ="orange"
    text.style.backgroundColor = "blue"
    text.classList.toggle("active")
    let newWord = document.createElement("p");
    newWord.textContent= "This is my page";
    document.body.appendChild(newWord)
    // text.classlist.remove("active")
}