/**
 * API Client for Professor Classroom Portal
 */

const API = {
  TOKEN_KEY: 'prof_classroom_token',

  getToken() {
    return localStorage.getItem(this.TOKEN_KEY);
  },

  setToken(token) {
    if (token) {
      localStorage.setItem(this.TOKEN_KEY, token);
    } else {
      localStorage.removeItem(this.TOKEN_KEY);
    }
  },

  clearToken() {
    localStorage.removeItem(this.TOKEN_KEY);
  },

  async request(endpoint, options = {}) {
    const headers = options.headers || {};
    const token = this.getToken();

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    if (options.body && !(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(options.body);
    }

    try {
      const response = await fetch(endpoint, {
        ...options,
        headers
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 401) {
          this.clearToken();
          window.dispatchEvent(new CustomEvent('auth:expired'));
        }
        throw new Error(data.error || `Request failed with status ${response.status}`);
      }

      return data;
    } catch (err) {
      console.error(`API Error [${endpoint}]:`, err);
      throw err;
    }
  },

  // Auth
  async register(data) {
    const res = await this.request('/api/auth/register', {
      method: 'POST',
      body: data
    });
    if (res.token) this.setToken(res.token);
    return res;
  },

  async login(identifier, password) {
    const res = await this.request('/api/auth/login', {
      method: 'POST',
      body: { identifier, password }
    });
    if (res.token) this.setToken(res.token);
    return res;
  },

  async logout() {
    try {
      await this.request('/api/auth/logout', { method: 'POST' });
    } catch (e) {
      // ignore
    } finally {
      this.clearToken();
    }
  },

  async getMe() {
    return this.request('/api/auth/me');
  },

  // Courses
  async getCourses() {
    return this.request('/api/courses');
  },

  async getCourse(id) {
    return this.request(`/api/courses/${id}`);
  },

  async createCourse(data) {
    return this.request('/api/courses', {
      method: 'POST',
      body: data
    });
  },

  async updateCourse(id, data) {
    return this.request(`/api/courses/${id}`, {
      method: 'PUT',
      body: data
    });
  },

  async deleteCourse(id) {
    return this.request(`/api/courses/${id}`, {
      method: 'DELETE'
    });
  },

  // Outline / Syllabus
  async getOutline(courseId) {
    return this.request(`/api/courses/${courseId}/outline`);
  },

  async addOutlineTopic(courseId, data) {
    return this.request(`/api/courses/${courseId}/outline`, {
      method: 'POST',
      body: data
    });
  },

  async updateOutlineTopic(courseId, topicId, data) {
    return this.request(`/api/courses/${courseId}/outline/${topicId}`, {
      method: 'PUT',
      body: data
    });
  },

  async deleteOutlineTopic(courseId, topicId) {
    return this.request(`/api/courses/${courseId}/outline/${topicId}`, {
      method: 'DELETE'
    });
  },

  // Slides & Materials
  async getSlides(courseId, topicId = null) {
    const url = topicId 
      ? `/api/courses/${courseId}/slides?topic_id=${topicId}`
      : `/api/courses/${courseId}/slides`;
    return this.request(url);
  },

  async uploadSlide(courseId, formData) {
    return this.request(`/api/courses/${courseId}/slides`, {
      method: 'POST',
      body: formData
    });
  },

  async deleteSlide(courseId, slideId) {
    return this.request(`/api/courses/${courseId}/slides/${slideId}`, {
      method: 'DELETE'
    });
  },

  getSlideFileUrl(storedFilename, download = false) {
    const token = this.getToken();
    return `/api/files/${encodeURIComponent(storedFilename)}?token=${encodeURIComponent(token)}${download ? '&download=1' : ''}`;
  },

  // Announcements
  async getAnnouncements(courseId) {
    return this.request(`/api/courses/${courseId}/announcements`);
  },

  async addAnnouncement(courseId, data) {
    return this.request(`/api/courses/${courseId}/announcements`, {
      method: 'POST',
      body: data
    });
  },

  async deleteAnnouncement(courseId, announcementId) {
    return this.request(`/api/courses/${courseId}/announcements/${announcementId}`, {
      method: 'DELETE'
    });
  }
};
