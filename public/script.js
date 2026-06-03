const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const formMessage = document.getElementById('formMessage');
const themeToggle = document.getElementById('themeToggle');

function setTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  themeToggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  localStorage.setItem('theme', theme);
}

function loadTheme() {
  const stored = localStorage.getItem('theme') || 'light';
  setTheme(stored);
}

themeToggle.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  setTheme(nextTheme);
});

async function loadTodos() {
  const response = await fetch('/todos');
  const todos = await response.json();
  todoList.innerHTML = todos
    .map(
      (todo) => `
        <li class="todo-item ${todo.done ? 'done' : ''}">
          <button class="toggle-button" data-id="${todo.id}">${todo.done ? '✔' : '◻'}</button>
          <span>${todo.text}</span>
          <button class="delete-button" data-id="${todo.id}">Delete</button>
        </li>
      `
    )
    .join('');
}

async function addTodo(text) {
  const response = await fetch('/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    const body = await response.json();
    throw new Error(body.error || 'Failed to add todo');
  }

  return response.json();
}

async function toggleTodo(id) {
  await fetch(`/todos/${id}/toggle`, { method: 'PATCH' });
}

async function deleteTodo(id) {
  await fetch(`/todos/${id}`, { method: 'DELETE' });
}

todoForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) {
    formMessage.textContent = 'Please enter a todo.';
    return;
  }

  try {
    formMessage.textContent = 'Adding todo...';
    await addTodo(text);
    todoInput.value = '';
    formMessage.textContent = 'Todo added!';
    await loadTodos();
  } catch (error) {
    formMessage.textContent = error.message;
  }
});

todoList.addEventListener('click', async (event) => {
  const toggleButton = event.target.closest('.toggle-button');
  const deleteButton = event.target.closest('.delete-button');

  if (toggleButton) {
    const id = toggleButton.dataset.id;
    await toggleTodo(id);
    await loadTodos();
    return;
  }

  if (deleteButton) {
    const id = deleteButton.dataset.id;
    await deleteTodo(id);
    await loadTodos();
  }
});

window.addEventListener('DOMContentLoaded', async () => {
  loadTheme();
  await loadTodos();
});
