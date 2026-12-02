/**
 * Database module for Professor Course Management System
 * Uses Node.js native SQLite (node:sqlite DatabaseSync)
 * Persistent database stored at: ./data/classroom.db
 */

const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');
const fs = require('node:fs');
const crypto = require('node:crypto');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'classroom.db');
const db = new DatabaseSync(dbPath);

// Enable foreign keys and WAL mode for better concurrency and integrity
db.exec('PRAGMA foreign_keys = ON;');
db.exec('PRAGMA journal_mode = WAL;');

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS professors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    prof_id TEXT UNIQUE NOT NULL COLLATE NOCASE,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL COLLATE NOCASE,
    department TEXT,
    password_hash TEXT NOT NULL,
    salt TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    professor_id INTEGER NOT NULL,
    expires_at DATETIME NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (professor_id) REFERENCES professors(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    professor_id INTEGER NOT NULL,
    code TEXT NOT NULL,
    title TEXT NOT NULL,
    section TEXT,
    semester TEXT,
    description TEXT,
    theme_color TEXT DEFAULT 'blue',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (professor_id) REFERENCES professors(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS outline_topics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    course_id INTEGER NOT NULL,
    week_number INTEGER DEFAULT 1,
    title TEXT NOT NULL,
    description TEXT,
    reading_materials TEXT,
    order_index INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS slides_materials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    course_id INTEGER NOT NULL,
    topic_id INTEGER,
    title TEXT NOT NULL,
    description TEXT,
    original_filename TEXT NOT NULL,
    stored_filename TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    mime_type TEXT NOT NULL,
    slide_notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (topic_id) REFERENCES outline_topics(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS announcements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    course_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
  );

  CREATE INDEX IF NOT EXISTS idx_courses_professor ON courses(professor_id);
  CREATE INDEX IF NOT EXISTS idx_outline_course ON outline_topics(course_id);
  CREATE INDEX IF NOT EXISTS idx_slides_course ON slides_materials(course_id);
  CREATE INDEX IF NOT EXISTS idx_announcements_course ON announcements(course_id);
`);

/**
 * Authentication Helpers
 */
function hashPassword(password, salt) {
  return crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
}

function verifyPassword(password, hash, salt) {
  const check = hashPassword(password, salt);
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(check, 'hex'));
}

function generateToken() {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Professor Account Operations
 */
function registerProfessor({ prof_id, name, email, department, password }) {
  const salt = crypto.randomBytes(16).toString('hex');
  const password_hash = hashPassword(password, salt);

  const stmt = db.prepare(`
    INSERT INTO professors (prof_id, name, email, department, password_hash, salt)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  try {
    const result = stmt.run(prof_id.trim(), name.trim(), email.trim().toLowerCase(), department ? department.trim() : null, password_hash, salt);
    return {
      id: Number(result.lastInsertRowid),
      prof_id: prof_id.trim(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      department: department ? department.trim() : null
    };
  } catch (err) {
    if (err.message && err.message.includes('UNIQUE constraint failed')) {
      if (err.message.includes('professors.prof_id')) {
        throw new Error('A professor with this ID already exists.');
      }
      if (err.message.includes('professors.email')) {
        throw new Error('A professor with this Email address already exists.');
      }
    }
    throw err;
  }
}

function loginProfessor(identifier, password) {
  const stmt = db.prepare(`
    SELECT * FROM professors
    WHERE prof_id = ? OR email = ?
    LIMIT 1
  `);
  const prof = stmt.get(identifier.trim(), identifier.trim().toLowerCase());
  if (!prof) {
    throw new Error('Invalid Professor ID / Email or Password.');
  }

  const valid = verifyPassword(password, prof.password_hash, prof.salt);
  if (!valid) {
    throw new Error('Invalid Professor ID / Email or Password.');
  }

  // Create session (valid for 7 days)
  const token = generateToken();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

  const sessionStmt = db.prepare(`
    INSERT INTO sessions (token, professor_id, expires_at)
    VALUES (?, ?, ?)
  `);
  sessionStmt.run(token, prof.id, expiresAt);

  return {
    token,
    professor: {
      id: prof.id,
      prof_id: prof.prof_id,
      name: prof.name,
      email: prof.email,
      department: prof.department
    }
  };
}

function getProfessorBySession(token) {
  if (!token) return null;

  const stmt = db.prepare(`
    SELECT p.id, p.prof_id, p.name, p.email, p.department, s.expires_at
    FROM sessions s
    JOIN professors p ON p.id = s.professor_id
    WHERE s.token = ?
    LIMIT 1
  `);
  const row = stmt.get(token);
  if (!row) return null;

  // Check expiration
  if (new Date(row.expires_at) < new Date()) {
    deleteSession(token);
    return null;
  }

  return {
    id: row.id,
    prof_id: row.prof_id,
    name: row.name,
    email: row.email,
    department: row.department
  };
}

function deleteSession(token) {
  if (!token) return;
  const stmt = db.prepare('DELETE FROM sessions WHERE token = ?');
  stmt.run(token);
}

/**
 * Course Operations (Strict isolation by professor_id)
 */
function getCoursesByProfessor(professorId) {
  const stmt = db.prepare(`
    SELECT 
      c.*,
      (SELECT COUNT(*) FROM outline_topics WHERE course_id = c.id) AS topic_count,
      (SELECT COUNT(*) FROM slides_materials WHERE course_id = c.id) AS slide_count,
      (SELECT COUNT(*) FROM announcements WHERE course_id = c.id) AS announcement_count
    FROM courses c
    WHERE c.professor_id = ?
    ORDER BY c.created_at DESC
  `);
  return stmt.all(professorId);
}

function getCourseById(courseId, professorId) {
  const stmt = db.prepare(`
    SELECT * FROM courses
    WHERE id = ? AND professor_id = ?
    LIMIT 1
  `);
  return stmt.get(courseId, professorId);
}

function createCourse(professorId, { code, title, section, semester, description, theme_color }) {
  const stmt = db.prepare(`
    INSERT INTO courses (professor_id, code, title, section, semester, description, theme_color)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    professorId,
    code.trim(),
    title.trim(),
    section ? section.trim() : null,
    semester ? semester.trim() : null,
    description ? description.trim() : null,
    theme_color || 'blue'
  );
  return getCourseById(Number(result.lastInsertRowid), professorId);
}

function updateCourse(courseId, professorId, { code, title, section, semester, description, theme_color }) {
  const existing = getCourseById(courseId, professorId);
  if (!existing) return null;

  const stmt = db.prepare(`
    UPDATE courses
    SET code = ?, title = ?, section = ?, semester = ?, description = ?, theme_color = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ? AND professor_id = ?
  `);
  stmt.run(
    code ? code.trim() : existing.code,
    title ? title.trim() : existing.title,
    section !== undefined ? (section ? section.trim() : null) : existing.section,
    semester !== undefined ? (semester ? semester.trim() : null) : existing.semester,
    description !== undefined ? (description ? description.trim() : null) : existing.description,
    theme_color || existing.theme_color,
    courseId,
    professorId
  );
  return getCourseById(courseId, professorId);
}

function deleteCourse(courseId, professorId) {
  const existing = getCourseById(courseId, professorId);
  if (!existing) return false;

  // Retrieve any stored files so they can be deleted from disk
  const slidesStmt = db.prepare('SELECT stored_filename FROM slides_materials WHERE course_id = ?');
  const slides = slidesStmt.all(courseId);

  const deleteStmt = db.prepare('DELETE FROM courses WHERE id = ? AND professor_id = ?');
  deleteStmt.run(courseId, professorId);

  return { success: true, filesToDelete: slides.map(s => s.stored_filename) };
}

/**
 * Outline / Syllabus Topics
 */
function getOutlineTopics(courseId, professorId) {
  const course = getCourseById(courseId, professorId);
  if (!course) return null;

  const stmt = db.prepare(`
    SELECT 
      t.*,
      (SELECT COUNT(*) FROM slides_materials WHERE topic_id = t.id) AS slide_count
    FROM outline_topics t
    WHERE t.course_id = ?
    ORDER BY t.week_number ASC, t.order_index ASC, t.id ASC
  `);
  return stmt.all(courseId);
}

function addOutlineTopic(courseId, professorId, { week_number, title, description, reading_materials, order_index }) {
  const course = getCourseById(courseId, professorId);
  if (!course) return null;

  const stmt = db.prepare(`
    INSERT INTO outline_topics (course_id, week_number, title, description, reading_materials, order_index)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    courseId,
    Number(week_number) || 1,
    title.trim(),
    description ? description.trim() : null,
    reading_materials ? reading_materials.trim() : null,
    Number(order_index) || 0
  );
  const rowStmt = db.prepare('SELECT * FROM outline_topics WHERE id = ?');
  return rowStmt.get(Number(result.lastInsertRowid));
}

function updateOutlineTopic(topicId, courseId, professorId, { week_number, title, description, reading_materials, order_index }) {
  const course = getCourseById(courseId, professorId);
  if (!course) return null;

  const stmt = db.prepare(`
    UPDATE outline_topics
    SET week_number = ?, title = ?, description = ?, reading_materials = ?, order_index = ?
    WHERE id = ? AND course_id = ?
  `);
  stmt.run(
    Number(week_number) || 1,
    title.trim(),
    description ? description.trim() : null,
    reading_materials ? reading_materials.trim() : null,
    Number(order_index) || 0,
    topicId,
    courseId
  );
  const rowStmt = db.prepare('SELECT * FROM outline_topics WHERE id = ?');
  return rowStmt.get(topicId);
}

function deleteOutlineTopic(topicId, courseId, professorId) {
  const course = getCourseById(courseId, professorId);
  if (!course) return false;

  const stmt = db.prepare('DELETE FROM outline_topics WHERE id = ? AND course_id = ?');
  stmt.run(topicId, courseId);
  return true;
}

/**
 * Slides & Course Materials
 */
function getSlides(courseId, professorId, topicId = null) {
  const course = getCourseById(courseId, professorId);
  if (!course) return null;

  let query = `
    SELECT s.*, t.title AS topic_title, t.week_number
    FROM slides_materials s
    LEFT JOIN outline_topics t ON t.id = s.topic_id
    WHERE s.course_id = ?
  `;
  const params = [courseId];

  if (topicId) {
    query += ' AND s.topic_id = ?';
    params.push(topicId);
  }

  query += ' ORDER BY s.created_at DESC';

  const stmt = db.prepare(query);
  return stmt.all(...params);
}

function addSlide(courseId, professorId, { topic_id, title, description, original_filename, stored_filename, file_size, mime_type, slide_notes }) {
  const course = getCourseById(courseId, professorId);
  if (!course) return null;

  const stmt = db.prepare(`
    INSERT INTO slides_materials (course_id, topic_id, title, description, original_filename, stored_filename, file_size, mime_type, slide_notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    courseId,
    topic_id ? Number(topic_id) : null,
    title.trim(),
    description ? description.trim() : null,
    original_filename,
    stored_filename,
    Number(file_size),
    mime_type,
    slide_notes ? slide_notes.trim() : null
  );

  const rowStmt = db.prepare(`
    SELECT s.*, t.title AS topic_title, t.week_number
    FROM slides_materials s
    LEFT JOIN outline_topics t ON t.id = s.topic_id
    WHERE s.id = ?
  `);
  return rowStmt.get(Number(result.lastInsertRowid));
}

function getSlideById(slideId, courseId, professorId) {
  const course = getCourseById(courseId, professorId);
  if (!course) return null;

  const stmt = db.prepare(`
    SELECT * FROM slides_materials
    WHERE id = ? AND course_id = ?
    LIMIT 1
  `);
  return stmt.get(slideId, courseId);
}

function getSlideByStoredFilename(storedFilename, professorId) {
  const stmt = db.prepare(`
    SELECT s.* 
    FROM slides_materials s
    JOIN courses c ON c.id = s.course_id
    WHERE s.stored_filename = ? AND c.professor_id = ?
    LIMIT 1
  `);
  return stmt.get(storedFilename, professorId);
}

function deleteSlide(slideId, courseId, professorId) {
  const slide = getSlideById(slideId, courseId, professorId);
  if (!slide) return null;

  const stmt = db.prepare('DELETE FROM slides_materials WHERE id = ? AND course_id = ?');
  stmt.run(slideId, courseId);

  return { success: true, stored_filename: slide.stored_filename };
}

/**
 * Stream Announcements
 */
function getAnnouncements(courseId, professorId) {
  const course = getCourseById(courseId, professorId);
  if (!course) return null;

  const stmt = db.prepare(`
    SELECT * FROM announcements
    WHERE course_id = ?
    ORDER BY created_at DESC
  `);
  return stmt.all(courseId);
}

function addAnnouncement(courseId, professorId, { title, content }) {
  const course = getCourseById(courseId, professorId);
  if (!course) return null;

  const stmt = db.prepare(`
    INSERT INTO announcements (course_id, title, content)
    VALUES (?, ?, ?)
  `);
  const result = stmt.run(courseId, title.trim(), content.trim());
  const rowStmt = db.prepare('SELECT * FROM announcements WHERE id = ?');
  return rowStmt.get(Number(result.lastInsertRowid));
}

function deleteAnnouncement(announcementId, courseId, professorId) {
  const course = getCourseById(courseId, professorId);
  if (!course) return false;

  const stmt = db.prepare('DELETE FROM announcements WHERE id = ? AND course_id = ?');
  stmt.run(announcementId, courseId);
  return true;
}

module.exports = {
  db,
  registerProfessor,
  loginProfessor,
  getProfessorBySession,
  deleteSession,
  getCoursesByProfessor,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getOutlineTopics,
  addOutlineTopic,
  updateOutlineTopic,
  deleteOutlineTopic,
  getSlides,
  addSlide,
  getSlideById,
  getSlideByStoredFilename,
  deleteSlide,
  getAnnouncements,
  addAnnouncement,
  deleteAnnouncement
};
