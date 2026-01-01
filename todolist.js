//  step one : value

const todoForm = document.querySelector(".todo-form");
const todoInput = document.querySelector(".todo-input");
const totoSelect = document.querySelector(".filter-todos");
const todoList = document.querySelector(".todolist");
const login = document.querySelector(".login");
const btnLogin = document.querySelector(".btn-login");
const btnClose = document.querySelector(".btn-close");
const inputLogin = document.querySelector(".input-login");
const todolayout = document.querySelector(".form-container ");
const errorMsg = document.querySelector(".error");
document.addEventListener("DOMContentLoaded", (e) => {
  if (isLoggedIn) {
    todolayout.classList.remove("hidden");
    login.classList.add("hidden");

    const todos = getAlltodos();
    addTodo(todos);
  } else {
    todolayout.classList.add("hidden");
    login.classList.remove("hidden");
  }
});

//  step to : add todo list

let filterValue = "all";
todoForm.addEventListener("submit", addTodoList);
totoSelect.addEventListener("change", (e) => {
  filterValue = e.target.value;
  filterTodo();
});

function addTodoList(e) {
  e.preventDefault();
  const creatTodo = {
    id: Date.now(),
    createAt: new Date().toISOString(),
    title: todoInput.value,
    iscompleted: false,
  };
  // todos.push(creatTodo);
  saveTodos(creatTodo);
  todoInput.value = "";
  filterTodo();
}

function addTodo(todos) {
  let result = "";
  todos.forEach((todo) => {
    result += `
  <li class="todo">
          <p class="todo__title  ${todo.iscompleted ? "completed" : " "} ">${
      todo.title
    }</p>
          <span class="todo__createdAt">${new Date(
            todo.createAt
          ).toLocaleDateString("Fa-ir", {
            year: "numeric",
            month: "numeric",
            weekday: "long",
            day: "numeric",
          })}</span>
          <button class="todo__check" data-todo-id=${
            todo.id
          } ><i class="far fa-check-square"></i></button>
          <button class="todo__remove" data-todo-id=${
            todo.id
          } ><i class="far fa-trash-alt"></i></button>
        </li>
  `;
  });

  todoList.innerHTML = result;
  const checkbtns = [...document.querySelectorAll(".todo__check")];
  checkbtns.forEach((btn) => {
    btn.addEventListener("click", todoCheck);
  });

  const removeBtns = document.querySelectorAll(".todo__remove");
  removeBtns.forEach((btn) => btn.addEventListener("click", todoRemove));
}

// step tree : filter
function filterTodo() {
  let todos = getAlltodos();
  switch (filterValue) {
    case "all": {
      addTodo(todos);
      break;
    }

    case "completed": {
      const completed = todos.filter((todo) => todo.iscompleted);
      addTodo(completed);
      break;
    }
    case "uncompleted": {
      const uncompleted = todos.filter((todo) => !todo.iscompleted);
      addTodo(uncompleted);
      break;
    }
    default: {
      addTodo(todos);
    }
  }
}

//  step four => check todo
function todoCheck(e) {
  let todos = getAlltodos();
  const todoId = Number(e.target.dataset.todoId);
  const todo = todos.find((todo) => todo.id === todoId);
  todo.iscompleted = !todo.iscompleted;
  saveAlltodos(todos);
  filterTodo();
}

//  step five => mack remove
function todoRemove(e) {
  let todos = getAlltodos();
  const todoId = e.target.dataset.todoId;
  todos = todos.filter((todo) => todo.id != todoId);
  saveAlltodos(todos);
  filterTodo();
}

// step six =>. web ApI. =>
function getAlltodos() {
  const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
  return savedTodos;
}

function saveTodos(todo) {
  let savedTodos = getAlltodos();
  savedTodos.push(todo);
  localStorage.setItem("todos", JSON.stringify(savedTodos));
  return savedTodos;
}

function saveAlltodos(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}

//  login

const password = 3350327591;
let passValue = "";
inputLogin.addEventListener("change", (e) => {
  passValue = Number(e.target.value);
});
btnLogin.addEventListener("click", acceptLogin);
function acceptLogin() {
  if (passValue === password) {
    localStorage.setItem("isLoggedIn", "true");
    todolayout.classList.remove("hidden");
    login.classList.add("hidden");
  } else {
    errorMsg.classList.remove("hidden");
    setTimeout(() => {
      errorMsg.classList.add("hidden");
    }, 2000);
  }
}
