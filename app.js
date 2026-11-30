/**
 * Main application coordinator for To-Do management, search, filtering, and theme preferences.
 */
const App = {
  currentUserId: null,
  todos: [],
  currentFilter: 'all', // 'all', 'active', 'completed'
  searchQuery: '',

  init() {
    this.cacheDOM();
    this.bindEvents();
    this.initTheme();
    this.initDate();
    AuthService.init();
  },

  cacheDOM() {
    this.taskForm = document.getElementById('add-task-form');
    this.taskInput = document.getElementById('task-input');
    this.prioritySelect = document.getElementById('select-priority');
    this.dueDateInput = document.getElementById('input-due-date');
    this.taskList = document.getElementById('task-list');
    this.emptyState = document.getElementById('empty-state');
    
    // Stats
    this.statTotal = document.getElementById('stat-total');
    this.statActive = document.getElementById('stat-active');
    this.statDone = document.getElementById('stat-done');
    this.progressFill = document.getElementById('progress-fill');
    this.progressPct = document.getElementById('progress-pct');

    // Controls
    this.searchInput = document.getElementById('search-input');
    this.filterPills = document.querySelectorAll('.filter-pill');
    this.btnClearCompleted = document.getElementById('btn-clear-completed');
    
    // Theme
    this.themeToggleBtn = document.getElementById('theme-toggle-btn');
    this.themeIcon = document.getElementById('theme-icon');

    // Toast container
    this.toastContainer = document.getElementById('toast-container');
    this.currentDateDisplay = document.getElementById('current-date');
  },

  bindEvents() {
    // Add task
    this.taskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.addTask();
    });

    // Filters
    this.filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        this.filterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.currentFilter = pill.dataset.filter;
        this.render();
      });
    });

    // Search
    this.searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.toLowerCase().trim();
      this.render();
    });

    // Clear completed
    this.btnClearCompleted.addEventListener('click', () => {
      this.clearCompleted();
    });

    // Theme toggle
    this.themeToggleBtn.addEventListener('click', () => {
      this.toggleTheme();
    });
  },

  initDate() {
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    this.currentDateDisplay.textContent = new Date().toLocaleDateString('en-US', options);
  },

  initTheme() {
    const savedTheme = StorageService.getTheme();
    document.documentElement.setAttribute('data-theme', savedTheme);
    this.updateThemeIcon(savedTheme);
  },

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const nextTheme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    StorageService.setTheme(nextTheme);
    this.updateThemeIcon(nextTheme);
  },

  updateThemeIcon(theme) {
    if (theme === 'dark') {
      // Sun icon for switching back to light
      this.themeIcon.innerHTML = `
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      `;
      this.themeToggleBtn.setAttribute('title', 'Switch to light mode');
    } else {
      // Moon icon
      this.themeIcon.innerHTML = `
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      `;
      this.themeToggleBtn.setAttribute('title', 'Switch to dark mode');
    }
  },

  loadUserTasks(userId) {
    this.currentUserId = userId;
    this.todos = StorageService.getTodos(userId);
    this.render();
  },

  saveAndRender() {
    if (this.currentUserId) {
      StorageService.saveTodos(this.currentUserId, this.todos);
    }
    this.render();
  },

  addTask() {
    const title = this.taskInput.value.trim();
    if (!title) return;

    const priority = this.prioritySelect.value;
    const dueDate = this.dueDateInput.value;

    const newTask = {
      id: 'task_' + Date.now(),
      title: title,
      priority: priority,
      dueDate: dueDate || null,
      completed: false,
      createdAt: new Date().toISOString()
    };

    this.todos.unshift(newTask);
    this.saveAndRender();

    // Reset inputs
    this.taskInput.value = '';
    this.prioritySelect.value = 'medium';
    this.dueDateInput.value = '';
    this.taskInput.focus();

    this.showToast('Task added!', 'success');
  },

  toggleTask(taskId) {
    const task = this.todos.find(t => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      this.saveAndRender();
      if (task.completed) {
        this.showToast('Task completed!', 'info');
      }
    }
  },

  editTask(taskId) {
    const task = this.todos.find(t => t.id === taskId);
    if (!task) return;

    const newTitle = prompt('Edit task description:', task.title);
    if (newTitle !== null && newTitle.trim() !== '') {
      task.title = newTitle.trim();
      this.saveAndRender();
      this.showToast('Task updated.', 'info');
    }
  },

  deleteTask(taskId) {
    this.todos = this.todos.filter(t => t.id !== taskId);
    this.saveAndRender();
    this.showToast('Task removed.', 'info');
  },

  clearCompleted() {
    const count = this.todos.filter(t => t.completed).length;
    if (count === 0) {
      this.showToast('No completed tasks to clear.', 'info');
      return;
    }
    this.todos = this.todos.filter(t => !t.completed);
    this.saveAndRender();
    this.showToast(`Cleared ${count} completed task(s).`, 'info');
  },

  updateStats() {
    const total = this.todos.length;
    const completed = this.todos.filter(t => t.completed).length;
    const active = total - completed;

    this.statTotal.textContent = total;
    this.statActive.textContent = active;
    this.statDone.textContent = completed;

    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
    this.progressFill.style.width = pct + '%';
    this.progressPct.textContent = pct + '%';
  },

  render() {
    this.updateStats();

    // Filter tasks
    let filtered = this.todos;

    if (this.currentFilter === 'active') {
      filtered = filtered.filter(t => !t.completed);
    } else if (this.currentFilter === 'completed') {
      filtered = filtered.filter(t => t.completed);
    }

    if (this.searchQuery) {
      filtered = filtered.filter(t => t.title.toLowerCase().includes(this.searchQuery));
    }

    // Render list
    this.taskList.innerHTML = '';

    if (filtered.length === 0) {
      this.emptyState.classList.remove('hidden');
    } else {
      this.emptyState.classList.add('hidden');
      filtered.forEach(task => {
        const item = document.createElement('div');
        item.className = `task-item ${task.completed ? 'completed' : ''}`;
        item.dataset.id = task.id;

        // Due date badge formatting
        let dateBadge = '';
        if (task.dueDate) {
          const dateObj = new Date(task.dueDate + 'T00:00:00');
          const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          dateBadge = `
            <span class="badge-date">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              ${formattedDate}
            </span>
          `;
        }

        item.innerHTML = `
          <div class="task-left">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} title="Mark complete" />
            <div class="task-content">
              <span class="task-title">${this.escapeHtml(task.title)}</span>
              <div class="task-badges">
                <span class="badge-priority ${task.priority}">${task.priority}</span>
                ${dateBadge}
              </div>
            </div>
          </div>
          <div class="task-actions">
            <button class="action-btn edit-btn" title="Edit task">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            </button>
            <button class="action-btn delete-btn" title="Delete task">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
        `;

        // Event listeners for item elements
        const checkbox = item.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => this.toggleTask(task.id));

        const editBtn = item.querySelector('.edit-btn');
        editBtn.addEventListener('click', () => this.editTask(task.id));

        const deleteBtn = item.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => this.deleteTask(task.id));

        this.taskList.appendChild(item);
      });
    }
  },

  escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  },

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconSvg = '';
    if (type === 'success') {
      iconSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    } else if (type === 'error') {
      iconSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>';
    } else {
      iconSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
    }

    toast.innerHTML = `${iconSvg} <span>${message}</span>`;
    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
