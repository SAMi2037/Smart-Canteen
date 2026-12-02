/**
 * Server for Professor Course Management System (Google Classroom-Style)
 * Built with native Node.js HTTP, crypto, fs, and SQLite. Zero external dependencies!
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const db = require('./db.js');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const UPLOADS_DIR = path.join(__dirname, 'uploads');

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// MIME types lookup
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.key': 'application/x-iwork-keynote-sffkey',
  '.txt': 'text/plain; charset=utf-8',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.doc': 'application/msword',
  '.zip': 'application/zip'
};

// Helper: send JSON response
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
  });
  res.end(JSON.stringify(data));
}

// Helper: parse JSON body
function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      // Prevent oversized requests (5MB limit for JSON)
      if (body.length > 5 * 1024 * 1024) {
        reject(new Error('Request body too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

// Helper: robust multipart form-data parser for slide file uploads
function parseMultipart(req, uploadDir) {
  return new Promise((resolve, reject) => {
    const contentType = req.headers['content-type'] || '';
    const boundaryMatch = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
    if (!boundaryMatch) {
      return reject(new Error('Missing boundary in multipart request'));
    }
    const boundary = boundaryMatch[1] || boundaryMatch[2];
    const boundaryBuf = Buffer.from('--' + boundary);
    const endBoundaryBuf = Buffer.from('--' + boundary + '--');

    const chunks = [];
    req.on('data', chunk => chunks.push(chunk));
    req.on('end', () => {
      const fullBuffer = Buffer.concat(chunks);
      const fields = {};
      const files = [];

      let cursor = 0;
      while (cursor < fullBuffer.length) {
        const nextBoundary = fullBuffer.indexOf(boundaryBuf, cursor);
        if (nextBoundary === -1) break;

        const partStart = nextBoundary + boundaryBuf.length;
        // Check if this is the final closing boundary
        if (fullBuffer.slice(nextBoundary, nextBoundary + endBoundaryBuf.length).equals(endBoundaryBuf)) {
          break;
        }

        // Advance past \r\n following the boundary
        let headerStart = partStart;
        if (fullBuffer[headerStart] === 13 && fullBuffer[headerStart + 1] === 10) {
          headerStart += 2;
        }

        const headerEnd = fullBuffer.indexOf(Buffer.from('\r\n\r\n'), headerStart);
        if (headerEnd === -1) break;

        const headerStr = fullBuffer.slice(headerStart, headerEnd).toString('utf-8');
        const contentStart = headerEnd + 4;

        const subsequentBoundary = fullBuffer.indexOf(boundaryBuf, contentStart);
        if (subsequentBoundary === -1) break;

        let contentEnd = subsequentBoundary;
        if (fullBuffer[contentEnd - 2] === 13 && fullBuffer[contentEnd - 1] === 10) {
          contentEnd -= 2;
        }

        const partBuffer = fullBuffer.slice(contentStart, contentEnd);

        // Header parsing
        const nameMatch = headerStr.match(/name="([^"]+)"/i);
        const filenameMatch = headerStr.match(/filename="([^"]*)"/i);
        const name = nameMatch ? nameMatch[1] : null;
        const filename = filenameMatch ? filenameMatch[1] : null;
        const typeMatch = headerStr.match(/content-type:\s*([^\r\n]+)/i);
        const contentTypePart = typeMatch ? typeMatch[1].trim() : 'application/octet-stream';

        if (name) {
          if (filename) {
            const ext = path.extname(filename) || '.bin';
            const storedFilename = `${Date.now()}_${crypto.randomBytes(8).toString('hex')}${ext}`;
            const targetPath = path.join(uploadDir, storedFilename);
            fs.writeFileSync(targetPath, partBuffer);

            files.push({
              fieldName: name,
              originalFilename: path.basename(filename),
              storedFilename,
              filePath: targetPath,
              fileSize: partBuffer.length,
              mimeType: contentTypePart
            });
          } else {
            fields[name] = partBuffer.toString('utf-8');
          }
        }

        cursor = subsequentBoundary;
      }

      resolve({ fields, files });
    });
    req.on('error', reject);
  });
}

// Helper: extract auth token from request
function getAuthToken(req, urlObj) {
  const authHeader = req.headers['authorization'];
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7).trim();
  }
  // Fallback to query parameter (e.g. for slide previews/downloads in iframes)
  if (urlObj && urlObj.searchParams.has('token')) {
    return urlObj.searchParams.get('token');
  }
  // Fallback to cookie
  const cookieHeader = req.headers['cookie'];
  if (cookieHeader) {
    const match = cookieHeader.match(/token=([a-f0-9]+)/);
    if (match) return match[1];
  }
  return null;
}

// Helper: authenticate professor or return 401
function requireAuth(req, res, urlObj) {
  const token = getAuthToken(req, urlObj);
  const professor = db.getProfessorBySession(token);
  if (!professor) {
    sendJson(res, 401, { error: 'Authentication required. Please log in.' });
    return null;
  }
  return professor;
}

// Main HTTP request handler
const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;
  const method = req.method;

  // CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
    });
    return res.end();
  }

  try {
    // -------------------------------------------------------------
    // Authentication Endpoints
    // -------------------------------------------------------------
    if (pathname === '/api/auth/register' && method === 'POST') {
      const body = await parseJsonBody(req);
      if (!body.prof_id || !body.name || !body.email || !body.password) {
        return sendJson(res, 400, { error: 'Professor ID, Name, Email, and Password are required.' });
      }
      if (body.password.length < 6) {
        return sendJson(res, 400, { error: 'Password must be at least 6 characters long.' });
      }

      const professor = db.registerProfessor(body);
      const session = db.loginProfessor(professor.prof_id, body.password);
      return sendJson(res, 201, {
        message: 'Professor account registered successfully.',
        token: session.token,
        professor: session.professor
      });
    }

    if (pathname === '/api/auth/login' && method === 'POST') {
      const body = await parseJsonBody(req);
      if (!body.identifier || !body.password) {
        return sendJson(res, 400, { error: 'Professor ID / Email and Password are required.' });
      }

      const session = db.loginProfessor(body.identifier, body.password);
      return sendJson(res, 200, {
        message: 'Login successful.',
        token: session.token,
        professor: session.professor
      });
    }

    if (pathname === '/api/auth/logout' && method === 'POST') {
      const token = getAuthToken(req, urlObj);
      if (token) {
        db.deleteSession(token);
      }
      return sendJson(res, 200, { message: 'Logged out successfully.' });
    }

    if (pathname === '/api/auth/me' && method === 'GET') {
      const professor = requireAuth(req, res, urlObj);
      if (!professor) return;
      return sendJson(res, 200, { professor });
    }

    // -------------------------------------------------------------
    // Courses Endpoints
    // -------------------------------------------------------------
    if (pathname === '/api/courses' && method === 'GET') {
      const prof = requireAuth(req, res, urlObj);
      if (!prof) return;

      const courses = db.getCoursesByProfessor(prof.id);
      return sendJson(res, 200, { courses });
    }

    if (pathname === '/api/courses' && method === 'POST') {
      const prof = requireAuth(req, res, urlObj);
      if (!prof) return;

      const body = await parseJsonBody(req);
      if (!body.code || !body.title) {
        return sendJson(res, 400, { error: 'Course code and Course title are required.' });
      }

      const course = db.createCourse(prof.id, body);
      return sendJson(res, 201, { course, message: 'Course created successfully.' });
    }

    // Match /api/courses/:id
    const courseMatch = pathname.match(/^\/api\/courses\/(\d+)$/);
    if (courseMatch) {
      const courseId = Number(courseMatch[1]);
      const prof = requireAuth(req, res, urlObj);
      if (!prof) return;

      if (method === 'GET') {
        const course = db.getCourseById(courseId, prof.id);
        if (!course) {
          return sendJson(res, 404, { error: 'Course not found or unauthorized.' });
        }
        return sendJson(res, 200, { course });
      }

      if (method === 'PUT') {
        const body = await parseJsonBody(req);
        const updated = db.updateCourse(courseId, prof.id, body);
        if (!updated) {
          return sendJson(res, 404, { error: 'Course not found or unauthorized.' });
        }
        return sendJson(res, 200, { course: updated, message: 'Course updated successfully.' });
      }

      if (method === 'DELETE') {
        const result = db.deleteCourse(courseId, prof.id);
        if (!result) {
          return sendJson(res, 404, { error: 'Course not found or unauthorized.' });
        }

        // Clean up files on disk
        if (result.filesToDelete && result.filesToDelete.length > 0) {
          for (const filename of result.filesToDelete) {
            const filePath = path.join(UPLOADS_DIR, filename);
            if (fs.existsSync(filePath)) {
              try { fs.unlinkSync(filePath); } catch (e) { /* ignore */ }
            }
          }
        }
        return sendJson(res, 200, { message: 'Course and all associated materials deleted successfully.' });
      }
    }

    // -------------------------------------------------------------
    // Course Outline / Syllabus Endpoints
    // -------------------------------------------------------------
    const outlineMatch = pathname.match(/^\/api\/courses\/(\d+)\/outline(?:\/(\d+))?$/);
    if (outlineMatch) {
      const courseId = Number(outlineMatch[1]);
      const topicId = outlineMatch[2] ? Number(outlineMatch[2]) : null;
      const prof = requireAuth(req, res, urlObj);
      if (!prof) return;

      if (method === 'GET' && !topicId) {
        const topics = db.getOutlineTopics(courseId, prof.id);
        if (topics === null) {
          return sendJson(res, 404, { error: 'Course not found or unauthorized.' });
        }
        return sendJson(res, 200, { topics });
      }

      if (method === 'POST' && !topicId) {
        const body = await parseJsonBody(req);
        if (!body.title) {
          return sendJson(res, 400, { error: 'Topic title is required.' });
        }
        const topic = db.addOutlineTopic(courseId, prof.id, body);
        if (!topic) {
          return sendJson(res, 404, { error: 'Course not found or unauthorized.' });
        }
        return sendJson(res, 201, { topic, message: 'Outline topic added.' });
      }

      if (method === 'PUT' && topicId) {
        const body = await parseJsonBody(req);
        const topic = db.updateOutlineTopic(topicId, courseId, prof.id, body);
        if (!topic) {
          return sendJson(res, 404, { error: 'Topic or course not found.' });
        }
        return sendJson(res, 200, { topic, message: 'Topic updated.' });
      }

      if (method === 'DELETE' && topicId) {
        const success = db.deleteOutlineTopic(topicId, courseId, prof.id);
        if (!success) {
          return sendJson(res, 404, { error: 'Topic or course not found.' });
        }
        return sendJson(res, 200, { message: 'Topic removed from outline.' });
      }
    }

    // -------------------------------------------------------------
    // Slides & Course Materials Endpoints
    // -------------------------------------------------------------
    const slidesMatch = pathname.match(/^\/api\/courses\/(\d+)\/slides(?:\/(\d+))?$/);
    if (slidesMatch) {
      const courseId = Number(slidesMatch[1]);
      const slideId = slidesMatch[2] ? Number(slidesMatch[2]) : null;
      const prof = requireAuth(req, res, urlObj);
      if (!prof) return;

      if (method === 'GET' && !slideId) {
        const topicId = urlObj.searchParams.get('topic_id');
        const slides = db.getSlides(courseId, prof.id, topicId ? Number(topicId) : null);
        if (slides === null) {
          return sendJson(res, 404, { error: 'Course not found or unauthorized.' });
        }
        return sendJson(res, 200, { slides });
      }

      if (method === 'POST' && !slideId) {
        // Upload slide file
        const { fields, files } = await parseMultipart(req, UPLOADS_DIR);
        if (!files || files.length === 0) {
          return sendJson(res, 400, { error: 'No slide file uploaded.' });
        }

        const uploadedFile = files[0];
        const title = fields.title || path.parse(uploadedFile.originalFilename).name;

        const slide = db.addSlide(courseId, prof.id, {
          topic_id: fields.topic_id || null,
          title,
          description: fields.description || '',
          original_filename: uploadedFile.originalFilename,
          stored_filename: uploadedFile.storedFilename,
          file_size: uploadedFile.fileSize,
          mime_type: uploadedFile.mimeType,
          slide_notes: fields.slide_notes || ''
        });

        if (!slide) {
          // Cleanup file
          try { fs.unlinkSync(uploadedFile.filePath); } catch (e) { /* ignore */ }
          return sendJson(res, 404, { error: 'Course not found or unauthorized.' });
        }

        return sendJson(res, 201, { slide, message: 'Slide uploaded successfully.' });
      }

      if (method === 'DELETE' && slideId) {
        const result = db.deleteSlide(slideId, courseId, prof.id);
        if (!result) {
          return sendJson(res, 404, { error: 'Slide or course not found.' });
        }

        // Remove file from disk
        const filePath = path.join(UPLOADS_DIR, result.stored_filename);
        if (fs.existsSync(filePath)) {
          try { fs.unlinkSync(filePath); } catch (e) { /* ignore */ }
        }

        return sendJson(res, 200, { message: 'Slide deleted successfully.' });
      }
    }

    // -------------------------------------------------------------
    // Announcements (Course Stream)
    // -------------------------------------------------------------
    const announceMatch = pathname.match(/^\/api\/courses\/(\d+)\/announcements(?:\/(\d+))?$/);
    if (announceMatch) {
      const courseId = Number(announceMatch[1]);
      const announcementId = announceMatch[2] ? Number(announceMatch[2]) : null;
      const prof = requireAuth(req, res, urlObj);
      if (!prof) return;

      if (method === 'GET' && !announcementId) {
        const announcements = db.getAnnouncements(courseId, prof.id);
        if (announcements === null) {
          return sendJson(res, 404, { error: 'Course not found or unauthorized.' });
        }
        return sendJson(res, 200, { announcements });
      }

      if (method === 'POST' && !announcementId) {
        const body = await parseJsonBody(req);
        if (!body.title || !body.content) {
          return sendJson(res, 400, { error: 'Announcement title and content are required.' });
        }
        const announcement = db.addAnnouncement(courseId, prof.id, body);
        return sendJson(res, 201, { announcement, message: 'Announcement posted.' });
      }

      if (method === 'DELETE' && announcementId) {
        const success = db.deleteAnnouncement(announcementId, courseId, prof.id);
        if (!success) {
          return sendJson(res, 404, { error: 'Announcement not found.' });
        }
        return sendJson(res, 200, { message: 'Announcement deleted.' });
      }
    }

    // -------------------------------------------------------------
    // Secure Slide/File Serving (Strict Professor Ownership Check)
    // -------------------------------------------------------------
    const fileMatch = pathname.match(/^\/api\/files\/([a-zA-Z0-9_\.\-]+)$/);
    if (fileMatch && method === 'GET') {
      const storedFilename = fileMatch[1];
      const prof = requireAuth(req, res, urlObj);
      if (!prof) return;

      const slide = db.getSlideByStoredFilename(storedFilename, prof.id);
      if (!slide) {
        return sendJson(res, 403, { error: 'Access denied. You do not own this material or it does not exist.' });
      }

      const filePath = path.join(UPLOADS_DIR, storedFilename);
      if (!fs.existsSync(filePath)) {
        return sendJson(res, 404, { error: 'File not found on disk.' });
      }

      const ext = path.extname(storedFilename).toLowerCase();
      const mime = MIME_TYPES[ext] || slide.mime_type || 'application/octet-stream';
      const stat = fs.statSync(filePath);

      const download = urlObj.searchParams.get('download') === '1';
      const disposition = download ? 'attachment' : 'inline';

      res.writeHead(200, {
        'Content-Type': mime,
        'Content-Length': stat.size,
        'Content-Disposition': `${disposition}; filename="${encodeURIComponent(slide.original_filename)}"`
      });

      const readStream = fs.createReadStream(filePath);
      return readStream.pipe(res);
    }

    // -------------------------------------------------------------
    // Static Frontend Assets (HTML, CSS, JS)
    // -------------------------------------------------------------
    let relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    // Prevent directory traversal
    const safePath = path.normalize(path.join(PUBLIC_DIR, relativePath));
    if (!safePath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403, { 'Content-Type': 'text/plain' });
      return res.end('Access Denied');
    }

    if (fs.existsSync(safePath) && fs.statSync(safePath).isFile()) {
      const ext = path.extname(safePath).toLowerCase();
      const mime = MIME_TYPES[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': mime });
      const readStream = fs.createReadStream(safePath);
      return readStream.pipe(res);
    }

    // Single Page Application Fallback: if not an API call, serve index.html
    if (!pathname.startsWith('/api/')) {
      const indexPath = path.join(PUBLIC_DIR, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        const readStream = fs.createReadStream(indexPath);
        return readStream.pipe(res);
      }
    }

    sendJson(res, 404, { error: 'Endpoint not found' });
  } catch (err) {
    console.error('Server error:', err);
    sendJson(res, 500, { error: err.message || 'Internal server error' });
  }
});

server.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` Professor Course Management System (Classroom)`);
  console.log(` Server is running at: http://localhost:${PORT}`);
  console.log(` SQLite Database:      ${path.join(__dirname, 'data', 'classroom.db')}`);
  console.log(` Slides Storage:       ${UPLOADS_DIR}`);
  console.log(`====================================================`);
});
