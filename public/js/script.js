const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

// Update Task Counter
function updateTaskCount() {
    const totalTasks = taskList.children.length;
    taskCount.textContent = `Total Tasks: ${totalTasks}`;
}

// Add Task Function
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create List Item
    const li = document.createElement("li");

    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";
    li.style.padding = "10px";
    li.style.marginBottom = "10px";
    li.style.backgroundColor = "#f8f9fa";
    li.style.borderRadius = "5px";

    // Task Text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Complete Task
    span.addEventListener("click", () => {
        span.style.textDecoration = "line-through";
        span.style.color = "gray";
    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.style.backgroundColor = "red";
    deleteBtn.style.color = "white";
    deleteBtn.style.border = "none";
    deleteBtn.style.padding = "6px 10px";
    deleteBtn.style.borderRadius = "5px";
    deleteBtn.style.cursor = "pointer";

    deleteBtn.addEventListener("click", () => {
        li.remove();
        updateTaskCount();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    updateTaskCount();
}

// Button Click
addBtn.addEventListener("click", addTask);

// Enter Key Support
taskInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});