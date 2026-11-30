/**
 * Main Application Logic for Professor Classroom Portal
 */

(function () {
  'use strict';

  // State
  const state = {
    user: null,
    courses: [],
    activeCourse: null,
    outline: [],
    slides: [],
    announcements: [],
    currentTab: 'stream',
    selectedTheme: 'blue'
  };

  // DOM Elements
  const elements = {
    // Header
    brandHome: document.getElementById('brand-home'),
    courseBreadcrumb: document.getElementById('course-breadcrumb'),
    breadcrumbHomeBtn: document.getElementById('breadcrumb-home-btn'),
    breadcrumbCourseName: document.getElementById('breadcrumb-course-name'),
    authActions: document.getElementById('auth-actions'),
    btnCreateCourseHeader: document.getElementById('btn-create-course-header'),
    profProfileBadge: document.getElementById('prof-profile-badge'),
    profAvatar: document.getElementById('prof-avatar'),
    profDisplayName: document.getElementById('prof-display-name'),
    profDisplayId: document.getElementById('prof-display-id'),
    btnLogout: document.getElementById('btn-logout'),

    // Views
    viewAuth: document.getElementById('view-auth'),
    viewApp: document.getElementById('view-app'),
    subviewDashboard: document.getElementById('subview-dashboard'),
    subviewCourse: document.getElementById('subview-course'),

    // Auth Forms
    tabLogin: document.getElementById('tab-login'),
    tabRegister: document.getElementById('tab-register'),
    formLogin: document.getElementById('form-login'),
    formRegister: document.getElementById('form-register'),
    loginId: document.getElementById('login-id'),
    loginPassword: document.getElementById('login-password'),
    regId: document.getElementById('reg-id'),
    regName: document.getElementById('reg-name'),
    regEmail: document.getElementById('reg-email'),
    regDept: document.getElementById('reg-dept'),
    regPassword: document.getElementById('reg-password'),

    // Dashboard
    coursesGrid: document.getElementById('courses-grid'),
    btnCreateCourseDash: document.getElementById('btn-create-course-dash'),

    // Course Tabs
    courseTabBtns: document.querySelectorAll('.course-tab-btn'),
    tabStream: document.getElementById('course-tab-stream'),
    tabOutline: document.getElementById('course-tab-outline'),
    tabSlides: document.getElementById('course-tab-slides'),
    tabSettings: document.getElementById('course-tab-settings'),

    // Stream elements
    courseHeroBanner: document.getElementById('course-hero-banner'),
    bannerCourseCode: document.getElementById('banner-course-code'),
    bannerCourseTitle: document.getElementById('banner-course-title'),
    bannerCourseSection: document.getElementById('banner-course-section'),
    bannerCourseSemester: document.getElementById('banner-course-semester'),
    bannerCourseProf: document.getElementById('banner-course-prof'),
    streamSidebarDesc: document.getElementById('stream-sidebar-desc'),
    streamOverviewTopics: document.getElementById('stream-overview-topics'),
    streamOverviewSlides: document.getElementById('stream-overview-slides'),
    composerTrigger: document.getElementById('composer-trigger'),
    announcementsFeed: document.getElementById('announcements-feed'),

    // Outline elements
    outlineList: document.getElementById('outline-list'),
    btnAddTopic: document.getElementById('btn-add-topic'),
    btnExportSyllabus: document.getElementById('btn-export-syllabus'),

    // Slides elements
    slidesGrid: document.getElementById('slides-grid'),
    slidesFilterTopic: document.getElementById('slides-filter-topic'),
    btnOpenUploadModal: document.getElementById('btn-open-upload-modal'),
    dropzoneUpload: document.getElementById('dropzone-upload'),
    dropzoneFileInput: document.getElementById('dropzone-file-input'),

    // Settings
    formEditCourse: document.getElementById('form-edit-course'),
    editCourseCode: document.getElementById('edit-course-code'),
    editCourseTitle: document.getElementById('edit-course-title'),
    editCourseSection: document.getElementById('edit-course-section'),
    editCourseSemester: document.getElementById('edit-course-semester'),
    editCourseDesc: document.getElementById('edit-course-desc'),
    editThemePicker: document.getElementById('edit-theme-picker'),
    btnDeleteCourse: document.getElementById('btn-delete-course'),

    // Modals
    modalCreateCourse: document.getElementById('modal-create-course'),
    formCreateCourse: document.getElementById('form-create-course'),
    createCourseCode: document.getElementById('create-course-code'),
    createCourseTitle: document.getElementById('create-course-title'),
    createCourseSection: document.getElementById('create-course-section'),
    createCourseSemester: document.getElementById('create-course-semester'),
    createCourseDesc: document.getElementById('create-course-desc'),
    createThemePicker: document.getElementById('create-theme-picker'),

    modalAnnouncement: document.getElementById('modal-announcement'),
    formCreateAnnouncement: document.getElementById('form-create-announcement'),
    announceTitle: document.getElementById('announce-title'),
    announceContent: document.getElementById('announce-content'),

    modalTopic: document.getElementById('modal-topic'),
    modalTopicTitle: document.getElementById('modal-topic-title'),
    formTopic: document.getElementById('form-topic'),
    topicEditId: document.getElementById('topic-edit-id'),
    topicWeek: document.getElementById('topic-week'),
    topicName: document.getElementById('topic-name'),
    topicDesc: document.getElementById('topic-desc'),
    topicReadings: document.getElementById('topic-readings'),

    modalUploadSlide: document.getElementById('modal-upload-slide'),
    formUploadSlide: document.getElementById('form-upload-slide'),
    slideFile: document.getElementById('slide-file'),
    slideTitle: document.getElementById('slide-title'),
    slideTopicSelect: document.getElementById('slide-topic-select'),
    slideNotes: document.getElementById('slide-notes'),
    btnSubmitUpload: document.getElementById('btn-submit-upload'),

    modalPreview: document.getElementById('modal-preview'),
    previewModalTitle: document.getElementById('preview-modal-title'),
    previewModalBody: document.getElementById('preview-modal-body'),
    previewBtnDownload: document.getElementById('preview-btn-download'),

    toastContainer: document.getElementById('toast-container')
  };

  // Utilities
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    elements.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function getInitials(name) {
    if (!name) return 'PR';
    const parts = name.replace(/^(dr\.|prof\.|mr\.|ms\.|mrs\.)\s*/i, '').trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0].substring(0, 2).toUpperCase();
  }

  // Modals management
  function openModal(modal) {
    modal.classList.add('active');
  }

  function closeModal(modal) {
    modal.classList.remove('active');
  }

  // Setup modal close listeners
  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-close');
      if (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) closeModal(modal);
      }
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // Color picker selection
  function setupColorPicker(containerId, onSelect) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const options = container.querySelectorAll('.color-option');
    options.forEach(opt => {
      opt.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        const color = opt.getAttribute('data-color');
        if (onSelect) onSelect(color);
      });
    });
  }

  setupColorPicker('create-theme-picker', (color) => {
    state.selectedTheme = color;
  });

  // Auth Handling
  elements.tabLogin.addEventListener('click', () => {
    elements.tabLogin.classList.add('active');
    elements.tabRegister.classList.remove('active');
    elements.formLogin.style.display = 'block';
    elements.formRegister.style.display = 'none';
  });

  elements.tabRegister.addEventListener('click', () => {
    elements.tabRegister.classList.add('active');
    elements.tabLogin.classList.remove('active');
    elements.formRegister.style.display = 'block';
    elements.formLogin.style.display = 'none';
  });

  elements.formLogin.addEventListener('submit', async (e) => {
    e.preventDefault();
    const identifier = elements.loginId.value.trim();
    const password = elements.loginPassword.value;

    try {
      const res = await API.login(identifier, password);
      state.user = res.professor;
      showToast(`Welcome back, ${state.user.name}!`, 'success');
      elements.formLogin.reset();
      initAppView();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  elements.formRegister.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      prof_id: elements.regId.value.trim(),
      name: elements.regName.value.trim(),
      email: elements.regEmail.value.trim(),
      department: elements.regDept.value.trim(),
      password: elements.regPassword.value
    };

    try {
      const res = await API.register(data);
      state.user = res.professor;
      showToast('Professor account created successfully!', 'success');
      elements.formRegister.reset();
      initAppView();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  elements.btnLogout.addEventListener('click', async () => {
    await API.logout();
    state.user = null;
    state.courses = [];
    state.activeCourse = null;
    showToast('Signed out successfully.');
    initAuthView();
  });

  window.addEventListener('auth:expired', () => {
    state.user = null;
    initAuthView();
    showToast('Session expired. Please sign in again.', 'error');
  });

  // Navigation handlers
  elements.brandHome.addEventListener('click', () => {
    if (state.user) {
      showDashboard();
    }
  });

  elements.breadcrumbHomeBtn.addEventListener('click', () => {
    showDashboard();
  });

  // Switch to Dashboard
  function showDashboard() {
    state.activeCourse = null;
    elements.courseBreadcrumb.style.display = 'none';
    elements.subviewCourse.style.display = 'none';
    elements.subviewDashboard.style.display = 'block';
    loadCourses();
  }

  // Switch to Course View
  async function openCourse(courseId) {
    try {
      const res = await API.getCourse(courseId);
      state.activeCourse = res.course;

      // Update Header Breadcrumb
      elements.breadcrumbCourseName.textContent = `${state.activeCourse.code}: ${state.activeCourse.title}`;
      elements.courseBreadcrumb.style.display = 'flex';

      // Update Views
      elements.subviewDashboard.style.display = 'none';
      elements.subviewCourse.style.display = 'block';

      // Switch to default tab: Stream
      switchCourseTab('stream');

      // Populate hero banner
      elements.bannerCourseCode.textContent = state.activeCourse.code;
      elements.bannerCourseTitle.textContent = state.activeCourse.title;
      elements.bannerCourseSection.textContent = state.activeCourse.section ? `Section: ${state.activeCourse.section}` : '';
      elements.bannerCourseSemester.textContent = state.activeCourse.semester ? state.activeCourse.semester : '';
      elements.bannerCourseProf.textContent = state.user.name;

      // Update Hero theme
      elements.courseHeroBanner.className = `course-banner theme-${state.activeCourse.theme_color || 'blue'}`;

      // Populate sidebar
      elements.streamSidebarDesc.textContent = state.activeCourse.description || 'No description added for this course.';

      // Load all sub-data concurrently
      await Promise.all([
        loadAnnouncements(),
        loadOutline(),
        loadSlides()
      ]);
    } catch (err) {
      showToast(err.message, 'error');
      showDashboard();
    }
  }

  // Tabs inside Course Detail
  function switchCourseTab(tabName) {
    state.currentTab = tabName;
    elements.courseTabBtns.forEach(btn => {
      if (btn.getAttribute('data-tab') === tabName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    elements.tabStream.style.display = tabName === 'stream' ? 'block' : 'none';
    elements.tabOutline.style.display = tabName === 'outline' ? 'block' : 'none';
    elements.tabSlides.style.display = tabName === 'slides' ? 'block' : 'none';
    elements.tabSettings.style.display = tabName === 'settings' ? 'block' : 'none';

    if (tabName === 'settings' && state.activeCourse) {
      populateSettingsForm();
    }
  }

  elements.courseTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      switchCourseTab(tab);
    });
  });

  // Course Management
  async function loadCourses() {
    try {
      const res = await API.getCourses();
      state.courses = res.courses || [];
      renderCoursesGrid();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  function renderCoursesGrid() {
    elements.coursesGrid.innerHTML = '';

    if (state.courses.length === 0) {
      elements.coursesGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🎓</div>
          <h3 class="empty-title">No Courses Created Yet</h3>
          <p class="empty-desc">
            You don't have any active classes. Click "Create Course" to add your first syllabus outline and upload lecture slides.
          </p>
          <button id="btn-create-first-course" class="btn btn-primary">
            + Create Your First Course
          </button>
        </div>
      `;
      const btn = document.getElementById('btn-create-first-course');
      if (btn) btn.addEventListener('click', () => openModal(elements.modalCreateCourse));
      return;
    }

    state.courses.forEach(course => {
      const card = document.createElement('div');
      card.className = 'course-card';

      const themeClass = `theme-${course.theme_color || 'blue'}`;

      card.innerHTML = `
        <div class="course-card-header ${themeClass}">
          <div>
            <span class="course-card-code">${escapeHtml(course.code)}</span>
            <h2 class="course-card-title">${escapeHtml(course.title)}</h2>
          </div>
          <div class="course-card-meta">
            ${course.section ? `<span>${escapeHtml(course.section)}</span> • ` : ''}
            <span>${escapeHtml(course.semester || 'Current Term')}</span>
          </div>
        </div>
        <div class="course-card-body">
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 14px; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">
            ${escapeHtml(course.description || 'No description provided.')}
          </p>
          <div class="course-stats-row">
            <div class="stat-item" title="Outline Topics">
              <span class="stat-icon">📚</span>
              <span><strong>${course.topic_count || 0}</strong> topics</span>
            </div>
            <div class="stat-item" title="Uploaded Slides">
              <span class="stat-icon">📂</span>
              <span><strong>${course.slide_count || 0}</strong> slides</span>
            </div>
            <div class="stat-item" title="Announcements">
              <span class="stat-icon">📢</span>
              <span><strong>${course.announcement_count || 0}</strong> updates</span>
            </div>
          </div>
        </div>
        <div class="course-card-footer">
          <span style="font-size: 0.82rem; font-weight: 500; color: var(--primary);">Open Class Portal</span>
          <div class="card-actions">
            <button class="btn btn-secondary btn-sm btn-open-course" data-id="${course.id}">
              Open &rarr;
            </button>
          </div>
        </div>
      `;

      card.addEventListener('click', (e) => {
        openCourse(course.id);
      });

      elements.coursesGrid.appendChild(card);
    });
  }

  // Create Course Modal
  elements.btnCreateCourseHeader.addEventListener('click', () => openModal(elements.modalCreateCourse));
  elements.btnCreateCourseDash.addEventListener('click', () => openModal(elements.modalCreateCourse));

  elements.formCreateCourse.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      code: elements.createCourseCode.value.trim(),
      title: elements.createCourseTitle.value.trim(),
      section: elements.createCourseSection.value.trim(),
      semester: elements.createCourseSemester.value.trim(),
      description: elements.createCourseDesc.value.trim(),
      theme_color: state.selectedTheme || 'blue'
    };

    try {
      const res = await API.createCourse(data);
      showToast('Course created successfully!', 'success');
      elements.formCreateCourse.reset();
      closeModal(elements.modalCreateCourse);
      loadCourses();
      openCourse(res.course.id);
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  // Course Settings
  function populateSettingsForm() {
    elements.editCourseCode.value = state.activeCourse.code || '';
    elements.editCourseTitle.value = state.activeCourse.title || '';
    elements.editCourseSection.value = state.activeCourse.section || '';
    elements.editCourseSemester.value = state.activeCourse.semester || '';
    elements.editCourseDesc.value = state.activeCourse.description || '';

    // Set active color
    const theme = state.activeCourse.theme_color || 'blue';
    elements.editThemePicker.querySelectorAll('.color-option').forEach(opt => {
      if (opt.getAttribute('data-color') === theme) {
        opt.classList.add('selected');
      } else {
        opt.classList.remove('selected');
      }
    });

    setupColorPicker('edit-theme-picker', (color) => {
      state.activeCourse.theme_color = color;
    });
  }

  elements.formEditCourse.addEventListener('submit', async (e) => {
    e.preventDefault();
    const selectedColorEl = elements.editThemePicker.querySelector('.color-option.selected');
    const color = selectedColorEl ? selectedColorEl.getAttribute('data-color') : 'blue';

    const data = {
      code: elements.editCourseCode.value.trim(),
      title: elements.editCourseTitle.value.trim(),
      section: elements.editCourseSection.value.trim(),
      semester: elements.editCourseSemester.value.trim(),
      description: elements.editCourseDesc.value.trim(),
      theme_color: color
    };

    try {
      const res = await API.updateCourse(state.activeCourse.id, data);
      state.activeCourse = res.course;
      showToast('Course settings saved!', 'success');
      // Update Hero banner
      elements.bannerCourseCode.textContent = state.activeCourse.code;
      elements.bannerCourseTitle.textContent = state.activeCourse.title;
      elements.bannerCourseSection.textContent = state.activeCourse.section ? `Section: ${state.activeCourse.section}` : '';
      elements.bannerCourseSemester.textContent = state.activeCourse.semester || '';
      elements.courseHeroBanner.className = `course-banner theme-${state.activeCourse.theme_color || 'blue'}`;
      elements.breadcrumbCourseName.textContent = `${state.activeCourse.code}: ${state.activeCourse.title}`;
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  elements.btnDeleteCourse.addEventListener('click', async () => {
    if (!state.activeCourse) return;
    const confirmDel = confirm(`Are you sure you want to permanently delete "${state.activeCourse.code}: ${state.activeCourse.title}"?\n\nAll syllabus modules, announcements, and uploaded lecture slides will be completely erased.`);
    if (!confirmDel) return;

    try {
      await API.deleteCourse(state.activeCourse.id);
      showToast('Course and files deleted.', 'info');
      showDashboard();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  // Announcements (Stream)
  async function loadAnnouncements() {
    if (!state.activeCourse) return;
    try {
      const res = await API.getAnnouncements(state.activeCourse.id);
      state.announcements = res.announcements || [];
      renderAnnouncements();
    } catch (err) {
      console.error(err);
    }
  }

  function renderAnnouncements() {
    elements.announcementsFeed.innerHTML = '';
    if (state.announcements.length === 0) {
      elements.announcementsFeed.innerHTML = `
        <div style="background: white; border: 1px dashed var(--border); border-radius: var(--radius-sm); padding: 32px; text-align: center; color: var(--text-secondary);">
          <div style="font-size: 28px; margin-bottom: 8px;">📢</div>
          <h4 style="color: var(--text-main); margin-bottom: 4px;">No announcements yet</h4>
          <p style="font-size: 0.88rem;">Use the composer above to post exam schedules, assignment reminders, or lecture updates.</p>
        </div>
      `;
      return;
    }

    state.announcements.forEach(ann => {
      const card = document.createElement('div');
      card.className = 'announcement-card';
      card.innerHTML = `
        <div class="announcement-header">
          <div class="announcement-author-info">
            <div class="prof-avatar" style="width: 32px; height: 32px; font-size: 0.8rem;">
              ${getInitials(state.user.name)}
            </div>
            <div>
              <div style="font-size: 0.88rem; font-weight: 600; color: var(--text-main);">${escapeHtml(state.user.name)}</div>
              <div class="announcement-date">${formatDate(ann.created_at)}</div>
            </div>
          </div>
          <button class="btn-icon btn-delete-announcement" data-id="${ann.id}" title="Delete Announcement">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
        <h4 class="announcement-title">${escapeHtml(ann.title)}</h4>
        <div class="announcement-content">${escapeHtml(ann.content)}</div>
      `;

      card.querySelector('.btn-delete-announcement').addEventListener('click', async (e) => {
        e.stopPropagation();
        if (confirm('Delete this announcement?')) {
          try {
            await API.deleteAnnouncement(state.activeCourse.id, ann.id);
            showToast('Announcement removed.');
            loadAnnouncements();
          } catch (err) {
            showToast(err.message, 'error');
          }
        }
      });

      elements.announcementsFeed.appendChild(card);
    });
  }

  elements.composerTrigger.addEventListener('click', () => {
    openModal(elements.modalAnnouncement);
  });

  elements.formCreateAnnouncement.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      title: elements.announceTitle.value.trim(),
      content: elements.announceContent.value.trim()
    };

    try {
      await API.addAnnouncement(state.activeCourse.id, data);
      showToast('Announcement posted to class stream!', 'success');
      elements.formCreateAnnouncement.reset();
      closeModal(elements.modalAnnouncement);
      loadAnnouncements();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  // Course Outline (Syllabus)
  async function loadOutline() {
    if (!state.activeCourse) return;
    try {
      const res = await API.getOutline(state.activeCourse.id);
      state.outline = res.topics || [];
      elements.streamOverviewTopics.textContent = state.outline.length;
      renderOutline();
      updateTopicDropdowns();
    } catch (err) {
      console.error(err);
    }
  }

  function renderOutline() {
    elements.outlineList.innerHTML = '';
    if (state.outline.length === 0) {
      elements.outlineList.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📋</div>
          <h3 class="empty-title">Course Outline is Empty</h3>
          <p class="empty-desc">
            Structure your course by adding weekly modules, lecture topics, and required textbook readings.
          </p>
          <button id="btn-add-first-topic" class="btn btn-primary">
            + Add Week 1 Module
          </button>
        </div>
      `;
      const btn = document.getElementById('btn-add-first-topic');
      if (btn) btn.addEventListener('click', () => openTopicModal());
      return;
    }

    state.outline.forEach(topic => {
      const card = document.createElement('div');
      card.className = 'module-card';

      // Find slides attached to this topic
      const topicSlides = state.slides.filter(s => s.topic_id === topic.id);

      let slidesHtml = '';
      if (topicSlides.length > 0) {
        slidesHtml = `
          <div style="margin-top: 12px;">
            <div style="font-size: 0.78rem; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; margin-bottom: 6px;">
              Attached Slides & Materials (${topicSlides.length})
            </div>
            <div class="module-slides-list">
              ${topicSlides.map(s => `
                <div class="slide-chip btn-preview-slide" data-stored="${s.stored_filename}" data-title="${escapeHtml(s.title)}" data-mime="${s.mime_type}">
                  <span>📄</span>
                  <span>${escapeHtml(s.title)}</span>
                  <span style="font-size: 0.72rem; color: var(--text-muted);">(${formatBytes(s.file_size)})</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      card.innerHTML = `
        <div class="module-header">
          <div class="module-title-wrap">
            <span class="week-badge">Week ${topic.week_number}</span>
            <h3 class="module-title">${escapeHtml(topic.title)}</h3>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-outline btn-sm btn-upload-for-topic" data-topic-id="${topic.id}" title="Upload slides directly to this module">
              + Add Slide
            </button>
            <button class="btn-icon btn-edit-topic" title="Edit Module">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 20h9"></path>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
              </svg>
            </button>
            <button class="btn-icon btn-delete-topic" title="Delete Module">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        </div>
        <div class="module-body">
          ${topic.description ? `<div class="module-description">${escapeHtml(topic.description)}</div>` : ''}
          ${topic.reading_materials ? `
            <div class="module-readings">
              <strong>📖 Readings:</strong> ${escapeHtml(topic.reading_materials)}
            </div>
          ` : ''}
          ${slidesHtml}
        </div>
      `;

      card.querySelector('.btn-edit-topic').addEventListener('click', () => {
        openTopicModal(topic);
      });

      card.querySelector('.btn-delete-topic').addEventListener('click', async () => {
        if (confirm(`Delete "Week ${topic.week_number}: ${topic.title}"?`)) {
          try {
            await API.deleteOutlineTopic(state.activeCourse.id, topic.id);
            showToast('Module removed from outline.');
            loadOutline();
          } catch (err) {
            showToast(err.message, 'error');
          }
        }
      });

      card.querySelector('.btn-upload-for-topic').addEventListener('click', () => {
        openUploadModal(topic.id);
      });

      // Preview chips
      card.querySelectorAll('.btn-preview-slide').forEach(chip => {
        chip.addEventListener('click', () => {
          const stored = chip.getAttribute('data-stored');
          const title = chip.getAttribute('data-title');
          const mime = chip.getAttribute('data-mime');
          openPreviewModal(stored, title, mime);
        });
      });

      elements.outlineList.appendChild(card);
    });
  }

  function openTopicModal(topic = null) {
    if (topic) {
      elements.modalTopicTitle.textContent = 'Edit Week / Module';
      elements.topicEditId.value = topic.id;
      elements.topicWeek.value = topic.week_number;
      elements.topicName.value = topic.title;
      elements.topicDesc.value = topic.description || '';
      elements.topicReadings.value = topic.reading_materials || '';
    } else {
      elements.modalTopicTitle.textContent = 'Add Week / Module';
      elements.topicEditId.value = '';
      const nextWeek = state.outline.length + 1;
      elements.topicWeek.value = nextWeek;
      elements.topicName.value = '';
      elements.topicDesc.value = '';
      elements.topicReadings.value = '';
    }
    openModal(elements.modalTopic);
  }

  elements.btnAddTopic.addEventListener('click', () => openTopicModal());

  elements.formTopic.addEventListener('submit', async (e) => {
    e.preventDefault();
    const topicId = elements.topicEditId.value;
    const data = {
      week_number: Number(elements.topicWeek.value),
      title: elements.topicName.value.trim(),
      description: elements.topicDesc.value.trim(),
      reading_materials: elements.topicReadings.value.trim()
    };

    try {
      if (topicId) {
        await API.updateOutlineTopic(state.activeCourse.id, topicId, data);
        showToast('Module updated successfully.', 'success');
      } else {
        await API.addOutlineTopic(state.activeCourse.id, data);
        showToast('Week added to course outline!', 'success');
      }
      closeModal(elements.modalTopic);
      loadOutline();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  // Print / Export Syllabus
  elements.btnExportSyllabus.addEventListener('click', () => {
    if (!state.activeCourse) return;
    const printWindow = window.open('', '_blank');
    const topicsHtml = state.outline.map(t => `
      <div style="margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid #ddd;">
        <h3 style="margin-bottom: 6px; color: #1a73e8;">Week ${t.week_number}: ${escapeHtml(t.title)}</h3>
        ${t.description ? `<p style="margin-bottom: 8px; color: #333;">${escapeHtml(t.description)}</p>` : ''}
        ${t.reading_materials ? `<p style="font-size: 0.9em; color: #555;"><strong>Required Readings:</strong> ${escapeHtml(t.reading_materials)}</p>` : ''}
      </div>
    `).join('');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Syllabus - ${escapeHtml(state.activeCourse.code)}: ${escapeHtml(state.activeCourse.title)}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; padding: 40px; max-width: 800px; margin: 0 auto; }
          .header { border-bottom: 2px solid #1a73e8; padding-bottom: 16px; margin-bottom: 24px; }
          .meta { font-size: 0.95em; color: #555; margin-top: 8px; }
          @media print { body { padding: 0; } }
        </style>
      </head>
      <body>
        <div class="header">
          <h1 style="margin: 0; font-size: 1.8em;">${escapeHtml(state.activeCourse.code)}: ${escapeHtml(state.activeCourse.title)}</h1>
          <div class="meta">
            ${state.activeCourse.section ? `<span>Section: ${escapeHtml(state.activeCourse.section)}</span> | ` : ''}
            <span>${escapeHtml(state.activeCourse.semester || '')}</span> | 
            <span>Instructor: ${escapeHtml(state.user.name)}</span>
          </div>
          ${state.activeCourse.description ? `<p style="margin-top: 12px; font-style: italic;">${escapeHtml(state.activeCourse.description)}</p>` : ''}
        </div>
        <h2>Course Schedule & Syllabus</h2>
        ${topicsHtml || '<p>No outline topics added yet.</p>'}
        <script>
          window.onload = function() { window.print(); };
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  });

  // Slides & Materials
  async function loadSlides() {
    if (!state.activeCourse) return;
    try {
      const topicId = elements.slidesFilterTopic.value;
      const res = await API.getSlides(state.activeCourse.id, topicId || null);
      state.slides = res.slides || [];
      elements.streamOverviewSlides.textContent = state.slides.length;
      renderSlides();
    } catch (err) {
      console.error(err);
    }
  }

  function updateTopicDropdowns() {
    // Filter dropdown
    const currentVal = elements.slidesFilterTopic.value;
    elements.slidesFilterTopic.innerHTML = '<option value="">All Topics / Modules</option>';
    elements.slideTopicSelect.innerHTML = '<option value="">General (No specific topic)</option>';

    state.outline.forEach(t => {
      const opt1 = document.createElement('option');
      opt1.value = t.id;
      opt1.textContent = `Week ${t.week_number}: ${t.title}`;
      elements.slidesFilterTopic.appendChild(opt1);

      const opt2 = document.createElement('option');
      opt2.value = t.id;
      opt2.textContent = `Week ${t.week_number}: ${t.title}`;
      elements.slideTopicSelect.appendChild(opt2);
    });

    elements.slidesFilterTopic.value = currentVal;
  }

  elements.slidesFilterTopic.addEventListener('change', () => {
    loadSlides();
  });

  function getFileBadgeClass(filename, mime) {
    const ext = filename.split('.').pop().toLowerCase();
    if (ext === 'pdf' || (mime && mime.includes('pdf'))) return 'pdf';
    if (ext === 'pptx' || ext === 'ppt' || (mime && mime.includes('presentation'))) return 'pptx';
    if (['png', 'jpg', 'jpeg', 'gif', 'svg'].includes(ext) || (mime && mime.startsWith('image/'))) return 'image';
    if (['doc', 'docx'].includes(ext)) return 'doc';
    return 'other';
  }

  function renderSlides() {
    elements.slidesGrid.innerHTML = '';
    if (state.slides.length === 0) {
      elements.slidesGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📁</div>
          <h3 class="empty-title">No Lecture Slides Uploaded</h3>
          <p class="empty-desc">
            Store presentation slides, lecture notes, or reference documents for this course. Only you have access.
          </p>
          <button id="btn-empty-upload-slide" class="btn btn-primary">
            + Upload Slides
          </button>
        </div>
      `;
      const btn = document.getElementById('btn-empty-upload-slide');
      if (btn) btn.addEventListener('click', () => openUploadModal());
      return;
    }

    state.slides.forEach(slide => {
      const card = document.createElement('div');
      card.className = 'slide-card';

      const badgeType = getFileBadgeClass(slide.original_filename, slide.mime_type);
      const ext = slide.original_filename.split('.').pop().toUpperCase();

      card.innerHTML = `
        <div class="slide-card-top">
          <div class="file-badge ${badgeType}">
            ${ext}
          </div>
          <div class="slide-card-details">
            <h4 class="slide-card-title" title="${escapeHtml(slide.title)}">${escapeHtml(slide.title)}</h4>
            <div class="slide-card-filename" title="${escapeHtml(slide.original_filename)}">${escapeHtml(slide.original_filename)}</div>
            <div class="slide-card-meta">
              <span>${formatBytes(slide.file_size)}</span>
              <span>•</span>
              <span>${formatDate(slide.created_at)}</span>
              ${slide.topic_title ? `
                <span>•</span>
                <span style="color: var(--primary); font-weight: 500;">Week ${slide.week_number}</span>
              ` : ''}
            </div>
          </div>
        </div>
        ${slide.slide_notes ? `
          <div class="slide-card-notes">
            <strong>Professor Lecture Notes:</strong>
            ${escapeHtml(slide.slide_notes)}
          </div>
        ` : ''}
        <div class="slide-card-actions">
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-primary btn-sm btn-preview" data-id="${slide.id}">
              Preview
            </button>
            <a href="${API.getSlideFileUrl(slide.stored_filename, true)}" download="${escapeHtml(slide.original_filename)}" class="btn btn-outline btn-sm">
              Download
            </a>
          </div>
          <button class="btn-icon btn-delete-slide" data-id="${slide.id}" title="Delete Slide">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      `;

      card.querySelector('.btn-preview').addEventListener('click', () => {
        openPreviewModal(slide.stored_filename, slide.title, slide.mime_type);
      });

      card.querySelector('.btn-delete-slide').addEventListener('click', async () => {
        if (confirm(`Delete slide deck "${slide.title}"?`)) {
          try {
            await API.deleteSlide(state.activeCourse.id, slide.id);
            showToast('Slide deleted.');
            loadSlides();
            loadOutline(); // to refresh chip list
          } catch (err) {
            showToast(err.message, 'error');
          }
        }
      });

      elements.slidesGrid.appendChild(card);
    });
  }

  function openUploadModal(preselectedTopicId = null) {
    elements.formUploadSlide.reset();
    if (preselectedTopicId) {
      elements.slideTopicSelect.value = preselectedTopicId;
    }
    openModal(elements.modalUploadSlide);
  }

  elements.btnOpenUploadModal.addEventListener('click', () => openUploadModal());

  // Drag and Drop Upload Zone
  elements.dropzoneUpload.addEventListener('click', () => {
    elements.dropzoneFileInput.click();
  });

  elements.dropzoneUpload.addEventListener('dragover', (e) => {
    e.preventDefault();
    elements.dropzoneUpload.classList.add('dragover');
  });

  elements.dropzoneUpload.addEventListener('dragleave', () => {
    elements.dropzoneUpload.classList.remove('dragover');
  });

  elements.dropzoneUpload.addEventListener('drop', (e) => {
    e.preventDefault();
    elements.dropzoneUpload.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleDirectFileUpload(e.dataTransfer.files[0]);
    }
  });

  elements.dropzoneFileInput.addEventListener('change', () => {
    if (elements.dropzoneFileInput.files && elements.dropzoneFileInput.files.length > 0) {
      handleDirectFileUpload(elements.dropzoneFileInput.files[0]);
    }
  });

  async function handleDirectFileUpload(file) {
    if (!state.activeCourse) return;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', file.name.replace(/\.[^/.]+$/, ''));

    showToast(`Uploading ${file.name}...`);
    try {
      await API.uploadSlide(state.activeCourse.id, formData);
      showToast('Slide uploaded successfully!', 'success');
      loadSlides();
      loadOutline();
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  elements.formUploadSlide.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!elements.slideFile.files || elements.slideFile.files.length === 0) {
      return showToast('Please select a file to upload.', 'error');
    }

    const file = elements.slideFile.files[0];
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', elements.slideTitle.value.trim() || file.name.replace(/\.[^/.]+$/, ''));
    if (elements.slideTopicSelect.value) {
      formData.append('topic_id', elements.slideTopicSelect.value);
    }
    if (elements.slideNotes.value.trim()) {
      formData.append('slide_notes', elements.slideNotes.value.trim());
    }

    elements.btnSubmitUpload.disabled = true;
    elements.btnSubmitUpload.textContent = 'Uploading...';

    try {
      await API.uploadSlide(state.activeCourse.id, formData);
      showToast('Slide uploaded successfully!', 'success');
      closeModal(elements.modalUploadSlide);
      elements.formUploadSlide.reset();
      loadSlides();
      loadOutline();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      elements.btnSubmitUpload.disabled = false;
      elements.btnSubmitUpload.textContent = 'Upload & Save';
    }
  });

  // Slide Preview Modal
  function openPreviewModal(storedFilename, title, mimeType) {
    elements.previewModalTitle.textContent = title;
    const fileUrl = API.getSlideFileUrl(storedFilename);
    const downloadUrl = API.getSlideFileUrl(storedFilename, true);
    elements.previewBtnDownload.href = downloadUrl;

    elements.previewModalBody.innerHTML = '';

    const ext = storedFilename.split('.').pop().toLowerCase();

    if (ext === 'pdf' || (mimeType && mimeType.includes('pdf'))) {
      const iframe = document.createElement('iframe');
      iframe.className = 'preview-viewer';
      iframe.src = fileUrl;
      elements.previewModalBody.appendChild(iframe);
    } else if (['png', 'jpg', 'jpeg', 'gif', 'svg'].includes(ext) || (mimeType && mimeType.startsWith('image/'))) {
      const container = document.createElement('div');
      container.className = 'image-preview-container';
      const img = document.createElement('img');
      img.src = fileUrl;
      img.alt = title;
      container.appendChild(img);
      elements.previewModalBody.appendChild(container);
    } else {
      // Presentation / Office Document Fallback view
      elements.previewModalBody.innerHTML = `
        <div style="text-align: center; color: white; padding: 40px 20px;">
          <div style="font-size: 54px; margin-bottom: 16px;">📑</div>
          <h3 style="margin-bottom: 8px;">${escapeHtml(title)}</h3>
          <p style="color: #b0bec5; font-size: 0.95rem; max-width: 480px; margin: 0 auto 24px;">
            This file is in <strong>.${ext.toUpperCase()}</strong> format. Direct presentation files (PPTX, Keynote, DOCX) can be downloaded or opened with PowerPoint, Keynote, or Google Slides.
          </p>
          <a href="${downloadUrl}" class="btn btn-primary" download>
            Download File (${ext.toUpperCase()})
          </a>
        </div>
      `;
    }

    openModal(elements.modalPreview);
  }

  // App Initialization
  function initAuthView() {
    elements.viewAuth.style.display = 'flex';
    elements.viewApp.style.display = 'none';
    elements.authActions.style.display = 'none';
    elements.profProfileBadge.style.display = 'none';
    elements.courseBreadcrumb.style.display = 'none';
  }

  function initAppView() {
    elements.viewAuth.style.display = 'none';
    elements.viewApp.style.display = 'block';
    elements.authActions.style.display = 'block';
    elements.profProfileBadge.style.display = 'flex';

    elements.profDisplayName.textContent = state.user.name;
    elements.profDisplayId.textContent = `ID: ${state.user.prof_id}`;
    elements.profAvatar.textContent = getInitials(state.user.name);

    showDashboard();
  }

  async function checkAuthSession() {
    const token = API.getToken();
    if (!token) {
      initAuthView();
      return;
    }

    try {
      const res = await API.getMe();
      if (res && res.professor) {
        state.user = res.professor;
        initAppView();
      } else {
        initAuthView();
      }
    } catch (err) {
      initAuthView();
    }
  }

  // Run on start
  checkAuthSession();

})();
