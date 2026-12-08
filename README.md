# TaskFlow

A simple, clean task manager built with plain HTML, CSS and JavaScript. TaskFlow is a portfolio project that I am using to practise front-end fundamentals and a proper GitHub workflow (branches, issues and pull requests).

> **Status:** 🚧 Work in progress. Improvements are tracked in the [Issues](https://github.com/dev-Asakundwi07/taskflow/issues) tab and delivered through pull requests.

## Features

- Create tasks with a title, description, category, priority and due date
- Categories: Personal, Work, Coding, Shopping
- Priorities: Low, Medium, High
- Mark tasks as complete, edit existing tasks and delete tasks
- Search tasks by title or description
- Filter by status (All / Active / Completed) and by category
- Overview stats: total, active and completed tasks
- Light and dark theme toggle that remembers your choice
- Tasks are saved in the browser using `localStorage`
- User input is escaped before it is displayed, to avoid HTML injection

## Tech Stack

- **HTML5** for structure
- **CSS3** with custom properties (CSS variables) for theming
- **Vanilla JavaScript (ES6)** for all logic, with no frameworks or libraries
- **Font Awesome 6** for icons and **Inter** (Google Fonts) for typography, both loaded from a CDN

## Project Structure

```
taskflow/
├── index.html   # Page structure and layout
├── style.css    # Styling and light/dark themes
├── script.js    # App logic: tasks, filters, search, theme, storage
└── README.md    # Project documentation
```

## Getting Started

No build tools or installs are needed.

1. Clone the repository:

   ```bash
   git clone https://github.com/dev-Asakundwi07/taskflow.git
   ```

2. Open the project folder:

   ```bash
   cd taskflow
   ```

3. Open `index.html` in your browser (double-click it, or use the Live Server extension in VS Code).

## Roadmap

Planned improvements, each delivered as its own pull request:

- [x] Add the ability to edit existing tasks
- [ ] Sort tasks by due date and priority
- [ ] Highlight overdue tasks
- [ ] Improve accessibility and mobile layout

## What I'm Learning

- DOM manipulation and event handling
- Working with `localStorage`
- Array methods such as `map`, `filter` and `includes`
- Theming with CSS custom properties
- Using branches, issues and pull requests on GitHub

## Author

**Asakundwi**, Computer Science student at Tshwane University of Technology (TUT).
