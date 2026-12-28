const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

const emptyState = document.getElementById("emptyState");
const clearCompleted = document.getElementById("clearCompleted");

const themeToggle = document.getElementById("themeToggle");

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

const applyTheme = (theme) => {
  const isDark = theme === "dark";

  if (isDark) {
    document.body.classList.add("dark");
    themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i> <span>Light mode</span>`;
  } else {
    document.body.classList.remove("dark");
    themeToggle.innerHTML = `<i class="fa-solid fa-moon"></i> <span>Dark mode</span>`;
  }
};

const savedTheme = localStorage.getItem("taskflow-theme");
if (savedTheme) {
  applyTheme(savedTheme);
}

themeToggle.addEventListener("click", () => {
  const isCurrentlyDark = document.body.classList.contains("dark");
  const newTheme = isCurrentlyDark ? "light" : "dark";

  applyTheme(newTheme);
  localStorage.setItem("taskflow-theme", newTheme);
});

const updateStats = () => {
  const total = tasks.length;

  const completed = tasks.filter((task) => task.completed).length;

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

  editingTaskId = Number(taskItem.dataset.id);

  taskInput.value = taskText;

  document.getElementById("submitBtn").textContent = "Update Task";

  taskInput.focus();
};

// Delete A Task
const deleteTask = (ele) => {
  const taskItem = ele.closest(".task-item");

  editingTaskId = Number(taskItem.dataset.id);

  openModal(
    "Delete Task?",
    "Are you sure you want to delete this task? This action cannot be undone?",
    "Yes, Delete",
    () => {
      tasks = tasks.filter((task) => task.id !== editingTaskId);

      saveTasks();

      renderTasks();
    },
  );
};

taskList.addEventListener("change", (event) => {
  if (!event.target.classList.contains("checkbox")) return;

  const taskItem = event.target.closest(".task-item");

  if (!taskItem) return;

  const task = tasks.find((task) => task.id === Number(taskItem.dataset.id));
  if (!task) return;

  task.completed = event.target.checked;

  saveTasks();
  renderTasks();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));

    button.classList.add("active");
    currentFilter = button.dataset.filter;

    renderTasks();
  });
});

clearCompleted.addEventListener("click", () => {
  const completedCount = tasks.filter((task) => task.completed).length;

  if (completedCount === 0) {
    openModal(
      "No Completed Tasks!",
      "There are no completed tasks available to clear.",
      "Okay",
      null,
    );
    return;
  }

  openModal(
    "Clear Completed Tasks?",
    `Are you sure you want to delete all ${completedCount} completed tasks? This action cannot be undone.`,
    "Clear All",
    () => {
      tasks = tasks.filter((task) => !task.completed);

      saveTasks();
      renderTasks();
    },
  );
});

const confirmModal = document.getElementById("confirmModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const cancelModal = document.getElementById("cancelModal");
const confirmAction = document.getElementById("confirmAction");

let pendingAction = null;

const openModal = (title, message, buttonText, action) => {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  confirmAction.textContent = buttonText;

  pendingAction = action;

  if (pendingAction === null) {
    confirmModal.querySelector(".modal-icon").classList.add("hide");
    confirmAction.classList.add("hide");
    cancelModal.textContent = buttonText;
  } else {
    confirmModal.querySelector(".modal-icon").classList.remove("hide");
    confirmAction.classList.remove("hide");
    cancelModal.textContent = "Cancel";
  }

  confirmModal.classList.add("active");
};

const closeModal = () => {
  confirmModal.classList.remove("active");
  pendingAction = null;
};

cancelModal.addEventListener("click", closeModal);

confirmAction.addEventListener("click", () => {
  if (pendingAction) {
    pendingAction();
  }

  closeModal();
});

confirmModal.addEventListener("click", (event) => {
  if (event.target === confirmModal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

renderTasks();
