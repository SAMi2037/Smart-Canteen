/**
 * Seed script: Populates a sample Professor account and demonstration course
 */

const db = require('./db.js');
const fs = require('node:fs');
const path = require('node:path');

function seed() {
  console.log('Seeding demo professor account...');

  let prof;
  try {
    prof = db.registerProfessor({
      prof_id: 'prof_smith',
      name: 'Dr. John Smith',
      email: 'smith@university.edu',
      department: 'Computer Science & Engineering',
      password: 'password123'
    });
    console.log('Created Professor:', prof.name, `(${prof.prof_id})`);
  } catch (e) {
    console.log('Professor prof_smith already exists.');
    // Look up ID
    const row = db.db.prepare("SELECT id, prof_id, name FROM professors WHERE prof_id = 'prof_smith'").get();
    prof = row;
  }

  if (!prof) return;

  // Check if course already exists
  const existingCourses = db.getCoursesByProfessor(prof.id);
  if (existingCourses.length === 0) {
    console.log('Creating sample course...');
    const course = db.createCourse(prof.id, {
      code: 'CS 101',
      title: 'Introduction to Computer Science',
      section: 'Section A',
      semester: 'Fall 2026',
      description: 'Foundations of algorithms, computational thinking, data structures, and computer architecture.',
      theme_color: 'blue'
    });

    // Add syllabus modules
    const m1 = db.addOutlineTopic(course.id, prof.id, {
      week_number: 1,
      title: 'Algorithms & Computational Thinking',
      description: 'Introduction to algorithmic problem solving, flowcharting, pseudocode, and time complexity basics.',
      reading_materials: 'Textbook Chapter 1: Foundations (pp. 5-32)',
      order_index: 0
    });

    const m2 = db.addOutlineTopic(course.id, prof.id, {
      week_number: 2,
      title: 'Data Structures: Arrays, Lists & Hash Tables',
      description: 'Linear vs non-linear structures, contiguous memory allocation, operations, and average-case analysis.',
      reading_materials: 'Textbook Chapter 2: Collections & Maps (pp. 35-78)',
      order_index: 1
    });

    const m3 = db.addOutlineTopic(course.id, prof.id, {
      week_number: 3,
      title: 'Object-Oriented Design & Abstraction',
      description: 'Encapsulation, inheritance, polymorphism, interface contracts, and modular software architecture.',
      reading_materials: 'Textbook Chapter 3: OOP Principles (pp. 80-125)',
      order_index: 2
    });

    // Create a sample slide file
    const uploadsDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    const sampleFileName = `sample_week1_algorithms_${Date.now()}.pdf`;
    const sampleFilePath = path.join(uploadsDir, sampleFileName);
    fs.writeFileSync(sampleFilePath, `%PDF-1.4\n% Sample Lecture Slides for CS 101 Week 1\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`);

    db.addSlide(course.id, prof.id, {
      topic_id: m1.id,
      title: 'Week 1: Algorithmic Thinking Slides',
      description: 'Introductory slides covering problem decomposition and Big-O notation basics.',
      original_filename: 'Week1_Lecture_Algorithms.pdf',
      stored_filename: sampleFileName,
      file_size: fs.statSync(sampleFilePath).size,
      mime_type: 'application/pdf',
      slide_notes: 'Spend 20 minutes on the divide-and-conquer binary search example. Remind students about lab 1.'
    });

    // Add announcement
    db.addAnnouncement(course.id, prof.id, {
      title: 'Welcome to CS 101 - Fall 2026 Semester!',
      content: 'Welcome everyone! Please review our Course Outline tab for weekly readings. You can download the Week 1 lecture slides directly from the Slides & Materials tab. Office hours are held on Tuesdays and Thursdays.'
    });

    console.log('Sample course seeded successfully!');
  } else {
    console.log('Sample course already exists.');
  }

  console.log('\n--- Login Credentials ---');
  console.log('Professor ID: prof_smith (or email: smith@university.edu)');
  console.log('Password:     password123');
  console.log('-------------------------\n');
}

seed();
