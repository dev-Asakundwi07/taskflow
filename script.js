/**
 * TaskFlow - Application State & Operations
 */
const TASKS_KEY = 'taskflow_tasks_css';
const THEME_KEY = 'taskflow_theme';

let tasks = loadTasks();
let currentFilter = 'all';
let currentCategory = 'all';
let searchQuery = '';
let editingId = null; // id of the task being edited, or null when adding a new task

// Selectors
const taskForm = document.getElementById('taskForm');
const taskTitleInput = document.getElementById('taskTitle');
const taskDescInput = document.getElementById('taskDesc');
const taskCategoryInput = document.getElementById('taskCategory');
const taskPriorityInput = document.getElementById('taskPriority');
const taskDueDateInput = document.getElementById('taskDueDate');
const formTitle = document.getElementById('formTitle');
const formIcon = document.getElementById('formIcon');
const submitBtn = document.getElementById('submitBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');

const taskListContainer = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const tabBtns = document.querySelectorAll('.tab-btn');

const statTotal = document.getElementById('statTotal');
const statActive = document.getElementById('statActive');
const statCompleted = document.getElementById('statCompleted');

const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIcon = document.getElementById('themeIcon');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderTasks();
});

/* ==========================================================================
   1. Theme Management (CSS Custom Property Switcher)
   ========================================================================== */
function initTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY) ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);

    if (theme === 'dark') {
        themeIcon.className = 'fa-solid fa-sun';
        themeIcon.style.color = '#f59e0b';
    } else {
        themeIcon.className = 'fa-solid fa-moon';
        themeIcon.style.color = '';
    }

    localStorage.setItem(THEME_KEY, theme);
}

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

/* ==========================================================================
   2. Task CRUD & Persistence
   ========================================================================== */
function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem(TASKS_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        // Corrupted or unreadable storage: start with an empty list
        return [];
    }
}

function saveTasksToLocalStorage() {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = taskTitleInput.value.trim();
    if (!title) return; // ignore titles that are only spaces

    // Edit mode: update the existing task instead of creating a new one
    if (editingId) {
        tasks = tasks.map(task =>
            task.id === editingId
                ? {
                    ...task,
                    title: title,
                    description: taskDescInput.value.trim(),
                    category: taskCategoryInput.value,
                    priority: taskPriorityInput.value,
                    dueDate: taskDueDateInput.value
                  }
                : task
        );
        saveTasksToLocalStorage();
        exitEditMode();
        return;
    }

    const newTask = {
        id: Date.now().toString(),
        title: title,
        description: taskDescInput.value.trim(),
        category: taskCategoryInput.value,
        priority: taskPriorityInput.value,
        dueDate: taskDueDateInput.value,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.unshift(newTask); // newest task first
    saveTasksToLocalStorage();
    renderTasks();
    taskForm.reset();
    taskTitleInput.focus();
});

function toggleTaskStatus(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasksToLocalStorage();
    renderTasks();
}

function startEdit(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    editingId = id;
    taskTitleInput.value = task.title;
    taskDescInput.value = task.description;
    taskCategoryInput.value = task.category;
    taskPriorityInput.value = task.priority;
    taskDueDateInput.value = task.dueDate;

    formTitle.textContent = 'Edit Task';
    formIcon.className = 'fa-solid fa-pen-to-square';
    submitBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i>Save Changes';
    cancelEditBtn.classList.remove('hidden');

    renderTasks(); // highlight the task being edited
    taskForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    taskTitleInput.focus();
}

function exitEditMode() {
    editingId = null;
    taskForm.reset();

    formTitle.textContent = 'Create Task';
    formIcon.className = 'fa-solid fa-circle-plus';
    submitBtn.innerHTML = '<i class="fa-solid fa-plus"></i>Add Task';
    cancelEditBtn.classList.add('hidden');

    renderTasks();
}

cancelEditBtn.addEventListener('click', exitEditMode);

function deleteTask(id) {
    if (id === editingId) exitEditMode(); // don't keep editing a deleted task
    tasks = tasks.filter(task => task.id !== id);
    saveTasksToLocalStorage();
    renderTasks();
}

/* ==========================================================================
   3. Filtering & Search
   ========================================================================== */
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    renderTasks();
});

categoryFilter.addEventListener('change', (e) => {
    currentCategory = e.target.value;
    renderTasks();
});

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;

    statTotal.textContent = total;
    statActive.textContent = active;
    statCompleted.textContent = completed;
}

/* ==========================================================================
   4. Render Pipeline
   ========================================================================== */
const categoryIcons = {
    Personal: 'fa-user',
    Work: 'fa-briefcase',
    Coding: 'fa-code',
    Shopping: 'fa-cart-shopping'
};

function renderTasks() {
    updateStats();

    const filteredTasks = tasks.filter(task => {
        const matchesStatus = currentFilter === 'all' ? true :
                              currentFilter === 'active' ? !task.completed :
                              task.completed;

        const matchesCategory = currentCategory === 'all' ? true : task.category === currentCategory;

        const matchesSearch = task.title.toLowerCase().includes(searchQuery) ||
                              task.description.toLowerCase().includes(searchQuery);

        return matchesStatus && matchesCategory && matchesSearch;
    });

    if (filteredTasks.length === 0) {
        taskListContainer.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');

    taskListContainer.innerHTML = filteredTasks.map(task => {
        const isCompleted = task.completed;
        const priorityClass = `badge-priority-${task.priority.toLowerCase()}`;

        return `
            <div class="task-item ${isCompleted ? 'completed' : ''} ${task.id === editingId ? 'editing' : ''}">
                <button onclick="toggleTaskStatus('${task.id}')"
                        class="task-checkbox ${isCompleted ? 'checked' : ''}"
                        aria-label="Toggle task completion">
                    ${isCompleted ? '<i class="fa-solid fa-check" style="font-size: 10px;"></i>' : ''}
                </button>

                <div class="task-content">
                    <div class="task-header">
                        <h3 class="task-title">${escapeHTML(task.title)}</h3>
                        <span class="badge ${priorityClass}">${escapeHTML(task.priority)}</span>
                        <span class="badge badge-category">
                            <i class="fa-solid ${categoryIcons[task.category] || 'fa-tag'}"></i>
                            ${escapeHTML(task.category)}
                        </span>
                    </div>

                    ${task.description ? `<p class="task-desc">${escapeHTML(task.description)}</p>` : ''}

                    ${task.dueDate ? `
                        <div class="task-date">
                            <i class="fa-regular fa-calendar-days"></i>
                            <span>Due ${escapeHTML(task.dueDate)}</span>
                        </div>
                    ` : ''}
                </div>

                <div class="task-actions">
                    <button onclick="startEdit('${task.id}')" class="btn-edit" aria-label="Edit task">
                        <i class="fa-regular fa-pen-to-square"></i>
                    </button>
                    <button onclick="deleteTask('${task.id}')" class="btn-delete" aria-label="Delete task">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function escapeHTML(str) {
    return String(str).replace(/[&<>'"]/g,
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}
