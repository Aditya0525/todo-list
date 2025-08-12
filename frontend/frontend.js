const API_URL = "/tasks";

// DOM elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Fetch all tasks
async function fetchTasks() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Failed to fetch tasks");
        const tasks = await response.json();
        renderTasks(tasks);
    } catch (error) {
        console.error("Error:", error);
        alert("Error fetching tasks");
    }
}

// Render tasks to the DOM
function renderTasks(tasks) {
    taskList.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        const taskText = document.createElement("span");
        taskText.textContent = task.title;
        taskText.style.cursor = "pointer";
        taskText.onclick = () => toggleTaskCompletion(task.id, !task.completed);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "🗑️";
        deleteBtn.onclick = (e) => {
            e.stopPropagation();
            deleteTask(task.id);
        };

        li.appendChild(taskText);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// Add a new task
async function addTask() {
    const title = taskInput.value.trim();
    if (!title) return;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title })
        });
        if (!response.ok) throw new Error("Failed to add task");
        taskInput.value = "";
        fetchTasks();
    } catch (error) {
        console.error("Error:", error);
        alert("Error adding task");
    }
}

// Delete a task
async function deleteTask(taskId) {
    try {
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: "DELETE"
        });
        if (!response.ok) throw new Error("Failed to delete task");
        fetchTasks();
    } catch (error) {
        console.error("Error:", error);
        alert("Error deleting task");
    }
}

// Toggle task completion status
async function toggleTaskCompletion(taskId, completed) {
    try {
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ completed })
        });
        if (!response.ok) throw new Error("Failed to update task");
        fetchTasks();
    } catch (error) {
        console.error("Error:", error);
        alert("Error updating task");
    }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("addButton").addEventListener("click", addTask);
    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addTask();
    });
    fetchTasks();
});
