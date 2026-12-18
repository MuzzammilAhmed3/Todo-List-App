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
let editingTaskId = null;

const saveTasks = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const updateStats = () => {
  const total = tasks.length;

  const completed = tasks.filter((task) => {
    return task.completed;
  }).length;

  const remaining = total - completed;

  totalTasks.textContent = total;
  completedTasks.textContent = completed;
  remainingTasks.textContent = remaining;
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

  emptyState.classList.toggle("hidden", filteredTasks.length > 0);

  if (filteredTasks.length === 0) {
    if (tasks.length > 0) {
      emptyState.querySelector("h3").textContent = "No matching tasks!";

      emptyState.querySelector("p").textContent = "Try selecting another filter.";
    } else {
      emptyState.querySelector("h3").textContent = "No tasks yet!";

      emptyState.querySelector("p").textContent = "Add your first task and start being productive.";
    }
  }

  filteredTasks.forEach((task) => {
    taskList.innerHTML += `${task.completed ? `<li class="task-item completed" data-id="${task.id}">` : `<li class="task-item" data-id="${task.id}">`}
              ${task.completed ? `<input type="checkbox" class="checkbox" checked />` : `<input type="checkbox" class="checkbox" />`}
              <span class="task-checkbox"></span>

            <span class="task-text">${task.text}</span>

            <div class="task-actions">
              <button type="button" class="action-btn edit-btn" data-action="edit" onClick="editTask(this)">Edit</button>
              <button type="button" class="action-btn delete-btn" data-action="delete" onClick="deleteTask(this)">
                Delete
              </button>
            </div>
          </li>`;
  });

  updateStats();
};

// Add New Task
const addTask = () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") return;

  // Update existing task
  if (editingTaskId !== null) {
    console.log(editingTaskId);
    return
    
    tasks = tasks.map((task) => {
      if (task.id === editingTaskId) {
        return {
          ...task,
          text: taskText,
        };
      }

      return task;
    });

    editingTaskId = null;
    document.getElementById("submitBtn").innerHTML = `<i class="fa-solid fa-plus"></i> Add Task`;
  }

  // Add New Task
  else {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    tasks.push(newTask);
  }

  saveTasks();

  taskInput.value = "";

  renderTasks();

  taskInput.focus();
};

// Edit A Task
const editTask = (ele) => {
  const taskItem = ele.closest(".task-item");

  const taskText = taskItem.querySelector(".task-text").textContent;

  const taskIndex = Array.from(taskList.children).indexOf(taskItem);

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  editingTaskId = filteredTasks[taskIndex].id;

  taskInput.value = taskText;

  document.getElementById("submitBtn").textContent = "Update Task";

  taskInput.focus();
};

// Delete A Task
const deleteTask = (ele) => {
  const deleteTaskText = ele.parentNode.previousElementSibling;
};

renderTasks();
