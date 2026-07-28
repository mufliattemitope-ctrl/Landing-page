let  = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");


button.onclick = function(){
    let task = input.value;
    if(task === ""){
        alert("please enter a task");
        return;
    }
    // create new task
    let li = document.createElement("li");
    li.textContent = task;

    // remove task when clicked
    li.onclick = function(){
        li.remove();
    }

    // add to list
    list.appendChild(li);

    // clear input
    input.value = "";

}