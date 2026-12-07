
let tasks = JSON.parse(
    localStorage.getItem("schoolTasks")
) || [];


// Save tasks to local storage
function saveTasks() {
    localStorage.setItem(
        "schoolTasks",
        JSON.stringify(tasks)
    );
}


// Adding a new assignment
function addTask() {

    let name = document.getElementById("taskName").value.trim();
    let className = document.getElementById("taskClass").value.trim();
    let date = document.getElementById("dueDate").value;

    if (name === "" || className === "" || date === "") {
        alert("Please enter the task name, class, and due date!");
        return;
    }

 
    let newTask = {
        name: name,
        className: className,
        date: date
    };

    
    tasks.push(newTask);
    saveTasks();
    displayTasks();

  
    document.getElementById("taskName").value = "";
    document.getElementById("taskClass").value = "";
    document.getElementById("dueDate").value = "";
}


// Display all assignments
function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML =
            "<p>No assignments yet. Add one above!</p>";
        return;
    }

    tasks.forEach(function(task, index) {

        let taskCard = document.createElement("div"); taskCard.className = "task";
        let heading = document.createElement("h3"); heading.textContent = "Task: " + task.name;
        let classText = document.createElement("p"); classText.textContent = "Class: " + task.className;
        let dateText = document.createElement("p"); dateText.textContent = "Due Date: " + task.date;
        let deleteButton = document.createElement("button"); deleteButton.textContent = "Delete Task";

        deleteButton.onclick = function() {
            deleteTask(index);
        };

        taskCard.appendChild(heading);
        taskCard.appendChild(classText);
        taskCard.appendChild(dateText);
        taskCard.appendChild(deleteButton);

        taskList.appendChild(taskCard);

    });
}


// Sort alphabetically
function sortAlphabetically() {

    tasks.sort(function(a, b) {

        let classCompare = a.className.localeCompare(b.className);

        if (classCompare !== 0) {
            return classCompare;
        }

        return a.name.localeCompare(b.name);

    });

    saveTasks();
    displayTasks();
}


// Sort by earliest due date
function sortByDate() {

    tasks.sort(function(a, b) {
        return new Date(a.date) - new Date(b.date);
    });

    saveTasks();
    displayTasks();
}

// Clear all assignments
function clearTasks() {
    if (tasks.length === 0) {
        alert("Your task list is already empty!");
        return;
    }
    const confirmClear = confirm("Do you want to clear all?");

    if (confirmClear) {
        tasks = [];
        saveTasks();
        displayTasks();
    }

}

// Delete one assignment
function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    displayTasks();
}


// Display saved assignments when page opens
displayTasks();