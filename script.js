const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

const emptyState = document.getElementById("emptyState");
const clearCompleted = document.getElementById("clearCompleted");

const filterButtons = document.querySelectorAll("[data-filter]");

let tasks = [];

try {
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  if (!Array.isArray(tasks)) {
    tasks = [];
  }
} catch (error) {
  console.error("Could not load saved tasks:", error);
  tasks = [];
}

let currentFilter = "all";

const saveTask = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const renderTasks = () => {
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (currentFilter === "active") {
    filteredTasks = tasks.filter((task) => {
      return !task.completed;
    });
  }

  if (currentFilter === "completed") {
    filteredTasks = tasks.filter((task) => {
      return task.completed;
    });
  }

  console.log(filteredTasks);
};

// Add New Task
const addTask = () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please Fill this Field");
    return;
  }

  let id = 1;

  const newTask = {
    id: id++,
    text: taskText,
    completed: false,
  };

  tasks.push(newTask);

  saveTask();

  taskInput.value = "";

  renderTasks();

  taskInput.focus();
};

renderTasks();
