var todoInput = document.getElementById("todoInput");
var addBtn = document.getElementById("addBtn");
var todoList = document.getElementById("todoList");
var taskCount = document.getElementById("taskCount");
var clearCompletedBtn = document.getElementById("clearCompleted");
var filterButtons = document.querySelectorAll(".filter-btn");

var todos = [];
var currentFilter = "all";

function loadTodos() {
  var savedTodos = localStorage.getItem("todos");
  if (savedTodos) {
    todos = JSON.parse(savedTodos);
    renderTodos();
  }
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function updateTaskCount() {
  var activeCount = 0;
  for (var i = 0; i < todos.length; i++) {
    if (!todos[i].completed) {
      activeCount++;
    }
  }

  if (activeCount === 1) {
    taskCount.textContent = "1 task remaining";
  } else {
    taskCount.textContent = activeCount + " tasks remaining";
  }
}

function createTodoElement(todo) {
  var li = document.createElement("li");
  li.className = "list-group-item d-flex align-items-center";

  if (todo.completed) {
    li.classList.add("completed");
  }

  var checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "form-check-input me-3";
  checkbox.style.width = "20px";
  checkbox.style.height = "20px";
  checkbox.checked = todo.completed;

  checkbox.onchange = function () {
    toggleTodo(todo.id);
  };

  var textSpan = document.createElement("span");
  textSpan.className = "todo-text flex-grow-1";
  textSpan.textContent = todo.text;

  var deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-sm btn-danger todo-delete";
  deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
  deleteBtn.onclick = function () {
    deleteTodo(todo.id);
  };

  li.appendChild(checkbox);
  li.appendChild(textSpan);
  li.appendChild(deleteBtn);

  return li;
}

function renderTodos() {
  todoList.innerHTML = "";

  var filteredTodos = [];

  if (currentFilter === "active") {
    for (var i = 0; i < todos.length; i++) {
      if (!todos[i].completed) {
        filteredTodos.push(todos[i]);
      }
    }
  } else if (currentFilter === "completed") {
    for (var i = 0; i < todos.length; i++) {
      if (todos[i].completed) {
        filteredTodos.push(todos[i]);
      }
    }
  } else {
    filteredTodos = todos;
  }

  for (var i = 0; i < filteredTodos.length; i++) {
    var todoElement = createTodoElement(filteredTodos[i]);
    todoList.appendChild(todoElement);
  }

  updateTaskCount();
}

function addTodo() {
  var text = todoInput.value.trim();
  if (text === "") {
    return;
  }

  var newTodo = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  todos.push(newTodo);
  saveTodos();
  renderTodos();
  todoInput.value = "";
  todoInput.focus();
}

function toggleTodo(id) {
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].id === id) {
      todos[i].completed = !todos[i].completed;
      saveTodos();
      renderTodos();
      break;
    }
  }
}

function deleteTodo(id) {
  var newTodos = [];
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].id !== id) {
      newTodos.push(todos[i]);
    }
  }
  todos = newTodos;
  saveTodos();
  renderTodos();
}

function clearCompleted() {
  var newTodos = [];
  for (var i = 0; i < todos.length; i++) {
    if (!todos[i].completed) {
      newTodos.push(todos[i]);
    }
  }
  todos = newTodos;
  saveTodos();
  renderTodos();
}

function setFilter(filter) {
  currentFilter = filter;

  for (var i = 0; i < filterButtons.length; i++) {
    var btn = filterButtons[i];
    if (btn.dataset.filter === filter) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  }

  renderTodos();
}

addBtn.onclick = addTodo;

todoInput.onkeypress = function (e) {
  if (e.key === "Enter") {
    addTodo();
  }
};

clearCompletedBtn.onclick = clearCompleted;

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].onclick = function () {
    var filter = this.dataset.filter;
    setFilter(filter);
  };
}

loadTodos();
