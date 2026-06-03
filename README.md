# My Node App

A simple full-stack Todo app built with Node.js, Express, HTML, CSS, and browser JavaScript.

## Features

- Add new todos
- Toggle todo completion
- Delete todos
- Persistent storage using `todos.json`
- Light / dark mode toggle

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm start
```

3. Open the app in your browser:

```text
http://localhost:3000
```

## Project structure

- `index.js` — Express server and todo API
- `public/index.html` — front-end HTML
- `public/styles.css` — styling
- `public/script.js` — browser JavaScript
- `todos.json` — saved todo data

## Push to GitHub

If you want to publish this project on GitHub, create a new repository and run:

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Replace `YOUR-USERNAME` and `YOUR-REPO` with your GitHub account and repository name.
