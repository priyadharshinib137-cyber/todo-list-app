function addTask(){

    var task = document.getElementById("task");

    if(task.value==""){
        alert("Enter a task");
        return;
    }

    var li = document.createElement("li");

    li.innerHTML = task.value + " <button class='delete' onclick='deleteTask(this)'>Delete</button>";

    document.getElementById("list").append(li);

    task.value="";
}

function deleteTask(button){
    button.parentElement.remove();
}