let input = document.querySelector(".entered-list");
let addBtn = document.querySelector(".add-list");
let tasks = document.querySelector(".tasks");

//  Load tasks when the page opens
window.addEventListener("DOMContentLoaded", loadTasks);

// enable/disable add button
input.addEventListener("keyup", () => {
    if (input.value.trim().length != 0) {
        addBtn.classList.add("active");
    } else {
        addBtn.classList.remove("active");
    }
});

// add new task
addBtn.addEventListener("click", () => {
    if (input.value.trim().length != 0) {
        createTask(input.value);
        input.value = "";
        addBtn.classList.remove("active");
        saveTasks();
    } else {
        alert("Please enter a task");
    }
});

//  Create and display a task
function createTask(text, completed = false) {
    let newItem = document.createElement("div");
    newItem.classList.add("item");
    if (completed) newItem.classList.add("completed");

    newItem.innerHTML = `
        <p>${text}</p>
        <div class="item-btn">
            <i class="fa-solid fa-pen-to-square edit"></i>
            <i class="fa-solid fa-check-double toggle"></i>
            <i class="fa-solid fa-xmark"></i>
        </div>
    `;

    tasks.appendChild(newItem);
}

// Delete / Toggle / Edit listeners
tasks.addEventListener("click", (e) => {
    const item = e.target.closest(".item");
    const taskText = item.querySelector("p");

    // delete
    if (e.target.classList.contains("fa-xmark")) {
        item.remove();
        saveTasks();
    }

    // toggle completed
    if (e.target.classList.contains("toggle")) {
        item.classList.toggle("completed");
        saveTasks();
    }

    // edit text
    if (e.target.classList.contains("edit")) {
        const currentText = taskText.textContent;
        const newText = prompt("Edit your task:", currentText);
        if (newText !== null && newText.trim() !== "") {
            taskText.textContent = newText.trim();
            saveTasks();
        }
    }
});

// Save to localStorage
function saveTasks() {
    let allTasks = [];
    document.querySelectorAll(".item").forEach(item => {
        allTasks.push({
            text: item.querySelector("p").textContent,
            completed: item.classList.contains("completed")
        });
    });
    localStorage.setItem("todo-tasks", JSON.stringify(allTasks));
}

// Load from localStorage
function loadTasks() {
    let saved = localStorage.getItem("todo-tasks");
    if (saved) {
        JSON.parse(saved).forEach(task => createTask(task.text, task.completed));
    }
}
