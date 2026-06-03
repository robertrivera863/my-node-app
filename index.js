const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;
const dataFile = path.join(__dirname, 'todos.json');

const defaultTodos = [
  { id: 1, text: 'Welcome! Add a todo below.', done: false },
];

function loadTodos() {
  try {
    if (fs.existsSync(dataFile)) {
      const raw = fs.readFileSync(dataFile, 'utf8');
      return JSON.parse(raw);
    }
  } catch (error) {
    console.error('Failed to load todos:', error);
  }
  return defaultTodos;
}

function saveTodos() {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(todos, null, 2));
  } catch (error) {
    console.error('Failed to save todos:', error);
  }
}

let todos = loadTodos();
let nextId = todos.reduce((max, item) => Math.max(max, item.id), 0) + 1;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/todos', (req, res) => {
  res.json(todos);
});

app.post('/todos', (req, res) => {
  const text = req.body.text?.trim();
  if (!text) {
    return res.status(400).json({ error: 'Todo text is required.' });
  }

  const todo = { id: nextId++, text, done: false };
  todos.push(todo);
  saveTodos();
  console.log(`New todo added: ${text}`);
  res.status(201).json(todo);
});

app.patch('/todos/:id/toggle', (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((item) => item.id === id);
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found.' });
  }

  todo.done = !todo.done;
  saveTodos();
  console.log(`Todo ${id} marked ${todo.done ? 'done' : 'not done'}`);
  res.json(todo);
});

app.delete('/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  todos = todos.filter((item) => item.id !== id);
  saveTodos();
  console.log(`Todo ${id} deleted`);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Server running! Open http://localhost:${PORT} in your browser.`);
});
