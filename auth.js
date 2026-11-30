/**
 * Authentication module handling Sign-In, Sign-Up, session restoration, and password validation.
 */
const AuthService = {
  activeTab: 'signin', // 'signin' or 'signup'

  init() {
    this.cacheDOM();
    this.bindEvents();
    this.checkExistingSession();
  },

  cacheDOM() {
    this.authSection = document.getElementById('auth-section');
    this.dashboardSection = document.getElementById('dashboard-section');
    this.userBadge = document.getElementById('user-badge');
    this.userEmailDisplay = document.getElementById('user-email-display');
    this.userAvatar = document.getElementById('user-avatar');
    
    this.tabSignIn = document.getElementById('tab-signin');
    this.tabSignUp = document.getElementById('tab-signup');
    this.formSignIn = document.getElementById('form-signin');
    this.formSignUp = document.getElementById('form-signup');
    
    // Auth alerts
    this.alertSignIn = document.getElementById('alert-signin');
    this.alertSignUp = document.getElementById('alert-signup');

    // Sign up password meter
    this.signupPassword = document.getElementById('signup-password');
    this.strengthBar = document.getElementById('strength-bar');
    this.strengthLabel = document.getElementById('strength-label');
  },

  bindEvents() {
    // Tab switching
    this.tabSignIn.addEventListener('click', () => this.switchTab('signin'));
    this.tabSignUp.addEventListener('click', () => this.switchTab('signup'));
    
    document.querySelectorAll('[data-switch-tab]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchTab(btn.dataset.switchTab);
      });
    });

    // Toggle password visibility
    document.querySelectorAll('.toggle-password').forEach(toggleBtn => {
      toggleBtn.addEventListener('click', (e) => {
        const input = toggleBtn.closest('.input-wrapper').querySelector('input');
        if (input.type === 'password') {
          input.type = 'text';
          toggleBtn.setAttribute('title', 'Hide password');
        } else {
          input.type = 'password';
          toggleBtn.setAttribute('title', 'Show password');
        }
      });
    });

    // Password strength check on signup
    this.signupPassword.addEventListener('input', () => {
      this.updatePasswordStrength(this.signupPassword.value);
    });

    // Submit Sign In
    this.formSignIn.addEventListener('submit', (e) => this.handleSignIn(e));

    // Submit Sign Up
    this.formSignUp.addEventListener('submit', (e) => this.handleSignUp(e));

    // Sign Out
    document.getElementById('btn-signout').addEventListener('click', () => this.handleSignOut());
  },

  switchTab(tab) {
    this.activeTab = tab;
    this.clearAlerts();
    if (tab === 'signin') {
      this.tabSignIn.classList.add('active');
      this.tabSignUp.classList.remove('active');
      this.formSignIn.classList.remove('hidden');
      this.formSignUp.classList.add('hidden');
    } else {
      this.tabSignUp.classList.add('active');
      this.tabSignIn.classList.remove('active');
      this.formSignUp.classList.remove('hidden');
      this.formSignIn.classList.add('hidden');
    }
  },

  clearAlerts() {
    this.alertSignIn.classList.add('hidden');
    this.alertSignIn.textContent = '';
    this.alertSignUp.classList.add('hidden');
    this.alertSignUp.textContent = '';
  },

  showAlert(type, message) {
    const alertBox = type === 'signin' ? this.alertSignIn : this.alertSignUp;
    alertBox.textContent = message;
    alertBox.classList.remove('hidden');
  },

  validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  updatePasswordStrength(password) {
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    let width = '0%';
    let color = 'transparent';
    let label = '';

    if (!password) {
      width = '0%';
      label = '';
    } else if (score <= 1) {
      width = '25%';
      color = 'var(--danger)';
      label = 'Weak';
    } else if (score <= 2) {
      width = '50%';
      color = 'var(--warning)';
      label = 'Fair';
    } else if (score <= 3) {
      width = '75%';
      color = 'var(--primary)';
      label = 'Good';
    } else {
      width = '100%';
      color = 'var(--success)';
      label = 'Strong';
    }

    this.strengthBar.style.width = width;
    this.strengthBar.style.backgroundColor = color;
    this.strengthLabel.textContent = label;
  },

  async handleSignUp(e) {
    e.preventDefault();
    this.clearAlerts();

    const emailInput = document.getElementById('signup-email');
    const passwordInput = document.getElementById('signup-password');
    const confirmPasswordInput = document.getElementById('signup-password-confirm');

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Validations
    if (!this.validateEmail(email)) {
      this.showAlert('signup', 'Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      this.showAlert('signup', 'Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      this.showAlert('signup', 'Passwords do not match.');
      return;
    }

    const existingUser = StorageService.findUserByEmail(email);
    if (existingUser) {
      this.showAlert('signup', 'An account with this email already exists. Try signing in.');
      return;
    }

    // Secure password hashing with unique salt
    const salt = CryptoService.generateSalt();
    const passwordHash = await CryptoService.hashPassword(password, salt);

    const newUser = {
      id: 'usr_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      email: email,
      salt: salt,
      passwordHash: passwordHash,
      createdAt: new Date().toISOString()
    };

    StorageService.createUser(newUser);
    const session = StorageService.setActiveSession(newUser);

    // Reset form inputs
    emailInput.value = '';
    passwordInput.value = '';
    confirmPasswordInput.value = '';
    this.updatePasswordStrength('');

    // Transition to dashboard
    App.showToast('Account created successfully!', 'success');
    this.onAuthenticated(session);
  },

  async handleSignIn(e) {
    e.preventDefault();
    this.clearAlerts();

    const emailInput = document.getElementById('signin-email');
    const passwordInput = document.getElementById('signin-password');

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!this.validateEmail(email)) {
      this.showAlert('signin', 'Please enter a valid email address.');
      return;
    }

    const user = StorageService.findUserByEmail(email);
    if (!user) {
      this.showAlert('signin', 'No account found with this email.');
      return;
    }

    // Hash input password with the user's stored salt and verify
    const inputHash = await CryptoService.hashPassword(password, user.salt);
    if (inputHash !== user.passwordHash) {
      this.showAlert('signin', 'Incorrect password. Please try again.');
      return;
    }

    const session = StorageService.setActiveSession(user);

    // Reset inputs
    emailInput.value = '';
    passwordInput.value = '';

    App.showToast('Welcome back!', 'success');
    this.onAuthenticated(session);
  },

  handleSignOut() {
    StorageService.clearActiveSession();
    this.userBadge.classList.add('hidden');
    this.dashboardSection.classList.add('hidden');
    this.authSection.classList.remove('hidden');
    this.switchTab('signin');
    App.showToast('Signed out successfully.', 'info');
  },

  checkExistingSession() {
    const session = StorageService.getActiveSession();
    if (session) {
      this.onAuthenticated(session);
    } else {
      this.authSection.classList.remove('hidden');
      this.dashboardSection.classList.add('hidden');
      this.userBadge.classList.add('hidden');
    }
  },

  onAuthenticated(session) {
    this.authSection.classList.add('hidden');
    this.dashboardSection.classList.remove('hidden');
    this.userBadge.classList.remove('hidden');

    this.userEmailDisplay.textContent = session.email;
    this.userAvatar.textContent = session.email.charAt(0).toUpperCase();

    // Notify to-do controller to load tasks for this user
    App.loadUserTasks(session.userId);
  }
};
