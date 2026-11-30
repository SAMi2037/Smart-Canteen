/**
 * LocalStorage management layer providing multi-user isolation.
 * Tasks are scoped per user account so multiple users can register/sign in independently.
 */
const StorageService = {
  KEYS: {
    USERS: 'taskflow_users',
    SESSION: 'taskflow_session',
    TODOS_PREFIX: 'taskflow_todos_',
    THEME: 'taskflow_theme'
  },

  // ---------------- User Store ----------------
  getUsers() {
    try {
      const data = localStorage.getItem(this.KEYS.USERS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error reading users from storage:', e);
      return [];
    }
  },

  saveUsers(users) {
    localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
  },

  findUserByEmail(email) {
    const users = this.getUsers();
    return users.find(u => u.email.toLowerCase() === email.trim().toLowerCase()) || null;
  },

  createUser(user) {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
    return user;
  },

  // ---------------- Session Store ----------------
  getActiveSession() {
    try {
      const session = localStorage.getItem(this.KEYS.SESSION);
      return session ? JSON.parse(session) : null;
    } catch (e) {
      console.error('Error reading session from storage:', e);
      return null;
    }
  },

  setActiveSession(user) {
    const session = {
      userId: user.id,
      email: user.email,
      name: user.email.split('@')[0],
      loggedInAt: new Date().toISOString()
    };
    localStorage.setItem(this.KEYS.SESSION, JSON.stringify(session));
    return session;
  },

  clearActiveSession() {
    localStorage.removeItem(this.KEYS.SESSION);
  },

  // ---------------- Per-User Todos ----------------
  getTodos(userId) {
    if (!userId) return [];
    try {
      const data = localStorage.getItem(this.KEYS.TODOS_PREFIX + userId);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error reading todos from storage:', e);
      return [];
    }
  },

  saveTodos(userId, todos) {
    if (!userId) return;
    localStorage.setItem(this.KEYS.TODOS_PREFIX + userId, JSON.stringify(todos));
  },

  // ---------------- Theme Preference ----------------
  getTheme() {
    return localStorage.getItem(this.KEYS.THEME) || 'dark';
  },

  setTheme(theme) {
    localStorage.setItem(this.KEYS.THEME, theme);
  }
};
