const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {

    if (taskInput.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    const listItem = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = taskInput.value;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("deleteBtn");

    listItem.appendChild(taskText);
    listItem.appendChild(deleteBtn);

    taskList.appendChild(listItem);

    taskInput.value = "";

    taskText.addEventListener("click", function () {
        taskText.classList.toggle("completed");
    });

    deleteBtn.addEventListener("click", function () {
        listItem.remove();
    });

});