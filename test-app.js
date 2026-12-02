/**
 * Comprehensive Automated Verification Test Suite
 * Tests authentication, course creation, outline syllabus, slide upload,
 * and verifies strict cross-professor isolation & access control.
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

// Spin up a test server instance on a random available port
const serverModule = require('./server.js'); // server already starts on PORT or 3000

// We will communicate with http://localhost:3000
const BASE_URL = 'http://localhost:3000';

function request(method, path, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      headers: { ...headers }
    };

    let reqBody = null;
    if (body) {
      if (Buffer.isBuffer(body)) {
        reqBody = body;
      } else if (typeof body === 'object') {
        reqBody = JSON.stringify(body);
        options.headers['Content-Type'] = 'application/json';
      } else {
        reqBody = String(body);
      }
      options.headers['Content-Length'] = Buffer.byteLength(reqBody);
    }

    const req = http.request(options, (res) => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        const raw = Buffer.concat(chunks);
        let json = null;
        try {
          json = JSON.parse(raw.toString('utf-8'));
        } catch (e) {
          // not JSON
        }
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          data: json,
          raw
        });
      });
    });

    req.on('error', reject);
    if (reqBody) {
      req.write(reqBody);
    }
    req.end();
  });
}

function createMultipartBody(boundary, fields, fileField) {
  const crlf = '\r\n';
  const parts = [];

  for (const [k, v] of Object.entries(fields)) {
    parts.push(Buffer.from(
      `--${boundary}${crlf}` +
      `Content-Disposition: form-data; name="${k}"${crlf}${crlf}` +
      `${v}${crlf}`
    ));
  }

  if (fileField) {
    parts.push(Buffer.from(
      `--${boundary}${crlf}` +
      `Content-Disposition: form-data; name="${fileField.name}"; filename="${fileField.filename}"${crlf}` +
      `Content-Type: ${fileField.contentType}${crlf}${crlf}`
    ));
    parts.push(fileField.content);
    parts.push(Buffer.from(crlf));
  }

  parts.push(Buffer.from(`--${boundary}--${crlf}`));
  return Buffer.concat(parts);
}

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exit(1);
  } else {
    console.log(`✅ PASSED: ${message}`);
  }
}

async function runTests() {
  console.log('--- Starting Automated Test Suite ---');
  const timestamp = Date.now();

  // Test 1: Register Professor A
  const profA_id = `prof_a_${timestamp}`;
  const regA = await request('POST', '/api/auth/register', {
    prof_id: profA_id,
    name: 'Dr. Alan Turing',
    email: `turing_${timestamp}@test.edu`,
    department: 'Computer Science',
    password: 'password123'
  });
  assert(regA.statusCode === 201, 'Professor A registered successfully');
  assert(regA.data.token, 'Session token issued to Professor A');
  const tokenA = regA.data.token;

  // Test 2: Login Professor A
  const loginA = await request('POST', '/api/auth/login', {
    identifier: profA_id,
    password: 'password123'
  });
  assert(loginA.statusCode === 200, 'Professor A logged in successfully');
  assert(loginA.data.professor.prof_id === profA_id, 'Profile data matches');

  // Test 3: Professor A creates Course 1
  const courseRes = await request('POST', '/api/courses', {
    code: 'CS 101',
    title: 'Theory of Computation',
    section: 'Sec 01',
    semester: 'Fall 2026',
    description: 'Introduction to automata and Turing machines',
    theme_color: 'purple'
  }, { 'Authorization': `Bearer ${tokenA}` });
  assert(courseRes.statusCode === 201, 'Professor A created course CS 101');
  const courseA = courseRes.data.course;
  assert(courseA.id > 0, 'Course received valid primary key ID');

  // Test 4: Professor A adds Outline Topic
  const topicRes = await request('POST', `/api/courses/${courseA.id}/outline`, {
    week_number: 1,
    title: 'Introduction to Turing Machines',
    description: 'Formal definition, transitions, acceptance',
    reading_materials: 'Chapter 1 (pp. 1-30)'
  }, { 'Authorization': `Bearer ${tokenA}` });
  assert(topicRes.statusCode === 201, 'Outline topic added to CS 101');
  const topicA = topicRes.data.topic;

  // Test 5: Professor A uploads mock slide file
  const boundary = '----WebKitFormBoundaryXYZ' + Date.now();
  const mockPdfContent = Buffer.from('%PDF-1.4 mock slide presentation content for testing');
  const multipartBody = createMultipartBody(boundary, {
    title: 'Lecture 1: Turing Machines Overview',
    topic_id: String(topicA.id),
    description: 'Slides for week 1 lecture',
    slide_notes: 'Emphasize halting problem example on slide 14'
  }, {
    name: 'file',
    filename: 'Lecture1_Slides.pdf',
    contentType: 'application/pdf',
    content: mockPdfContent
  });

  const slideRes = await request('POST', `/api/courses/${courseA.id}/slides`, multipartBody, {
    'Authorization': `Bearer ${tokenA}`,
    'Content-Type': `multipart/form-data; boundary=${boundary}`
  });
  assert(slideRes.statusCode === 201, 'Slide uploaded successfully');
  const slideA = slideRes.data.slide;
  assert(slideA.stored_filename, 'Slide has stored_filename');

  // Test 6: Professor A posts stream announcement
  const announceRes = await request('POST', `/api/courses/${courseA.id}/announcements`, {
    title: 'Welcome to CS 101!',
    content: 'Please review the syllabus and download the week 1 slides before class.'
  }, { 'Authorization': `Bearer ${tokenA}` });
  assert(announceRes.statusCode === 201, 'Announcement posted to class stream');

  // Test 7: Professor A can access own slide file
  const fileDownloadA = await request('GET', `/api/files/${slideA.stored_filename}?download=1`, null, {
    'Authorization': `Bearer ${tokenA}`
  });
  assert(fileDownloadA.statusCode === 200, 'Professor A can download own slide file');
  assert(fileDownloadA.headers['content-type'] === 'application/pdf', 'Correct MIME type served');

  // Test 8: Register Professor B (Second isolated professor)
  const profB_id = `prof_b_${timestamp}`;
  const regB = await request('POST', '/api/auth/register', {
    prof_id: profB_id,
    name: 'Dr. Ada Lovelace',
    email: `lovelace_${timestamp}@test.edu`,
    department: 'Mathematics',
    password: 'password456'
  });
  assert(regB.statusCode === 201, 'Professor B registered successfully');
  const tokenB = regB.data.token;

  // Test 9: STRICT ISOLATION CHECKS FOR PROFESSOR B
  console.log('\n--- Verifying Cross-Professor Isolation & Access Control ---');

  // 9a: Professor B lists courses -> must see 0 courses
  const coursesB = await request('GET', '/api/courses', null, {
    'Authorization': `Bearer ${tokenB}`
  });
  assert(coursesB.statusCode === 200, 'Professor B course list fetched');
  assert(coursesB.data.courses.length === 0, 'Professor B sees 0 courses (cannot see Professor A courses)');

  // 9b: Professor B attempts to get Professor A's course directly
  const attemptGetCourse = await request('GET', `/api/courses/${courseA.id}`, null, {
    'Authorization': `Bearer ${tokenB}`
  });
  assert(attemptGetCourse.statusCode === 404, 'Professor B blocked from accessing Professor A course directly (404/Unauthorized)');

  // 9c: Professor B attempts to get Professor A's outline
  const attemptGetOutline = await request('GET', `/api/courses/${courseA.id}/outline`, null, {
    'Authorization': `Bearer ${tokenB}`
  });
  assert(attemptGetOutline.statusCode === 404, 'Professor B blocked from viewing Professor A syllabus outline');

  // 9d: Professor B attempts to get Professor A's slides
  const attemptGetSlides = await request('GET', `/api/courses/${courseA.id}/slides`, null, {
    'Authorization': `Bearer ${tokenB}`
  });
  assert(attemptGetSlides.statusCode === 404, 'Professor B blocked from viewing Professor A slides list');

  // 9e: Professor B attempts to download Professor A's stored slide file directly
  const attemptDownloadSlide = await request('GET', `/api/files/${slideA.stored_filename}`, null, {
    'Authorization': `Bearer ${tokenB}`
  });
  assert(attemptDownloadSlide.statusCode === 403, 'Professor B strictly forbidden from downloading Professor A slide file (403 Forbidden)');

  // 9f: Unauthenticated request to download slide file
  const unauthDownload = await request('GET', `/api/files/${slideA.stored_filename}`);
  assert(unauthDownload.statusCode === 401, 'Unauthenticated user blocked from downloading slide file (401 Unauthorized)');

  // Test 10: Professor A updates course details
  const updateCourse = await request('PUT', `/api/courses/${courseA.id}`, {
    code: 'CS 101-HONORS',
    title: 'Theory of Computation (Honors)',
    theme_color: 'teal'
  }, { 'Authorization': `Bearer ${tokenA}` });
  assert(updateCourse.statusCode === 200, 'Professor A updated course details');
  assert(updateCourse.data.course.code === 'CS 101-HONORS', 'Course code updated properly');

  console.log('\n======================================================');
  console.log('🎉 ALL 14 AUTOMATED TESTS PASSED WITH 100% SUCCESS!');
  console.log('======================================================\n');
  process.exit(0);
}

runTests().catch(err => {
  console.error('Test execution error:', err);
  process.exit(1);
});
