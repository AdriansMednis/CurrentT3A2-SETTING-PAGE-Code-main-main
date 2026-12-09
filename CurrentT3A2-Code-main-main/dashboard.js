let deletedTask = null;

// Load saved tasks when page opens
window.onload = function () {
    loadTasks();
};

// Elements
const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");
const searchBox = document.getElementById("taskSearch");

// Add Task
addTaskBtn.addEventListener("click", () => {

    const name = prompt("Enter task name:");

    if (!name || name.trim() === "") return;

    const date = prompt("Enter due date (DD/MM/YY):");

    createTask(name, date || "No Date", false);

    saveTasks();
    updateStats();

});

// Create Task
function createTask(name, date, completed) {

    const task = document.createElement("div");

    task.classList.add("task");

    if (completed) {
        task.classList.add("completed");
    }

    task.innerHTML = `

        <div class="task-left">

            <input
                type="checkbox"
                class="completeCheck"
                ${completed ? "checked" : ""}
            >

            <span class="taskName">${name}</span>

            <span>${date}</span>

        </div>

        <div class="task-buttons">

    <button class="undoBtn">↩️</button>

    <button class="editBtn">✏️</button>

    <button class="deleteBtn">🗑️</button>

</div>

    `;

    taskList.appendChild(task);

}

// Edit + Delete
document.addEventListener("click", function (e) {

    // Undo Complete
if (e.target.classList.contains("undoBtn")) {

    const task =
        e.target.closest(".task");

    const checkbox =
        task.querySelector(".completeCheck");

    checkbox.checked = false;

    task.classList.remove("completed");

    saveTasks();
    updateStats();

}
    // Delete
    if (e.target.classList.contains("deleteBtn")) {

    if (confirm("Delete this task?")) {

        const task =
            e.target.closest(".task");

        deletedTask = {

            name:
                task.querySelector(".taskName")
                .textContent,

            date:
                task.querySelectorAll("span")[1]
                .textContent,

            completed:
                task.querySelector(".completeCheck")
                .checked

        };

        task.remove();

        saveTasks();
        updateStats();

    }

}

    // Edit
    if (e.target.classList.contains("editBtn")) {

        const taskName =
            e.target
                .closest(".task")
                .querySelector(".taskName");

        const newName =
            prompt(
                "Edit task:",
                taskName.textContent
            );

        if (newName && newName.trim() !== "") {

            taskName.textContent = newName;

            saveTasks();
        }

    }

});

// Complete Task
document.addEventListener("change", function (e) {

    if (e.target.classList.contains("completeCheck")) {

        const task =
            e.target.closest(".task");

        task.classList.toggle(
            "completed",
            e.target.checked
        );

        saveTasks();
        updateStats();

    }

});

// Search Tasks
searchBox.addEventListener("keyup", () => {

    const searchText =
        searchBox.value.toLowerCase();

    document
        .querySelectorAll(".task")
        .forEach(task => {

            const text =
                task.textContent.toLowerCase();

            if (text.includes(searchText)) {

                task.style.display = "flex";

            } else {

                task.style.display = "none";

            }

        });

});

// Update Statistics
function updateStats() {

    const total =
        document.querySelectorAll(".task").length;

    const completed =
        document.querySelectorAll(
            ".completeCheck:checked"
        ).length;

    const remaining =
        total - completed;

    document.getElementById(
        "totalTasks"
    ).textContent = total;

    document.getElementById(
        "completedTasks"
    ).textContent = completed;

    document.getElementById(
        "remainingTasks"
    ).textContent = remaining;

    document.getElementById(
        "dueToday"
    ).textContent = 0;

    let percent = 0;

    if (total > 0) {

        percent = Math.round(
            (completed / total) * 100
        );

    }

    document.getElementById(
        "progressPercent"
    ).textContent = percent + "%";

    updateProgressColour(percent);

}

// Progress Ring Colour
function updateProgressColour(percent) {

    let colour = "#ff4d4d";

    if (percent >= 50) {
        colour = "#ffb347";
    }

    if (percent === 100) {
        colour = "#31d07f";
    }

    const progressCircle =
        document.getElementById(
            "progressCircle"
        );

    progressCircle.style.background =
        `conic-gradient(
            ${colour}
            ${percent * 3.6}deg,
            #d9d9d9 0deg
        )`;

}

// Save Tasks
function saveTasks() {

    const tasks = [];

    document
        .querySelectorAll(".task")
        .forEach(task => {

            tasks.push({

                name:
                    task.querySelector(
                        ".taskName"
                    ).textContent,

                date:
                    task.querySelectorAll(
                        "span"
                    )[1].textContent,

                completed:
                    task.querySelector(
                        ".completeCheck"
                    ).checked

            });

        });

    localStorage.setItem(
        "dashboardTasks",
        JSON.stringify(tasks)
    );

}

// Load Tasks
function loadTasks() {

    const savedTasks =
        JSON.parse(
            localStorage.getItem(
                "dashboardTasks"
            )
        ) || [];

    savedTasks.forEach(task => {

        createTask(
            task.name,
            task.date,
            task.completed
        );

    });

    // Example tasks first time
    if (savedTasks.length === 0) {

        createTask(
            "Biology Homework",
            "29/12/26",
            false
        );

        createTask(
            "History Homework",
            "21/12/26",
            true
        );

        saveTasks();

    }

    updateStats();

}
const undoDeleteBtn =
document.getElementById("undoDeleteBtn");

undoDeleteBtn.addEventListener("click", () => {

    if (deletedTask === null) {

        alert("No deleted task to restore.");

        return;
    }

    createTask(
        deletedTask.name,
        deletedTask.date,
        deletedTask.completed
    );

    deletedTask = null;

    saveTasks();
    updateStats();

});