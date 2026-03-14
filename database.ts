import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('college.db');

// Initialize database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT NOT NULL, -- Engineering, Arts & Science, Pharmacy, etc.
    name TEXT NOT NULL,
    duration TEXT NOT NULL,
    eligibility TEXT NOT NULL,
    departments TEXT NOT NULL,
    fee_general REAL NOT NULL,
    fee_reservation REAL NOT NULL,
    fee_management REAL NOT NULL
  );

  CREATE TABLE IF NOT EXISTS transport (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    route_no TEXT NOT NULL,
    location TEXT NOT NULL,
    timing TEXT NOT NULL,
    pickup_points TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS facilities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL, -- Hostel, Lab, Canteen, Water, Sports, Placement
    name TEXT NOT NULL,
    details TEXT NOT NULL,
    extra_info TEXT, -- e.g., rules, menu, equipment
    photo_url TEXT
  );

  CREATE TABLE IF NOT EXISTS rules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT NOT NULL, -- Dress Code, Attendance, Library, etc.
    rule_text TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT NOT NULL,
    photo_url TEXT
  );

  CREATE TABLE IF NOT EXISTS clubs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    photo_url TEXT
  );
`);

// Seed some initial data if empty
const courseCount = db.prepare('SELECT COUNT(*) as count FROM courses').get() as { count: number };
if (courseCount.count === 0) {
  const insertCourse = db.prepare(`
    INSERT INTO courses (category, name, duration, eligibility, departments, fee_general, fee_reservation, fee_management)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertCourse.run('Engineering', 'B.E. Computer Science', '4 Years', '12th Pass (PCM)', 'CSE, IT', 85000, 45000, 150000);
  insertCourse.run('Engineering', 'B.E. Mechanical Engineering', '4 Years', '12th Pass (PCM)', 'Mechanical', 80000, 40000, 140000);
  insertCourse.run('Arts & Science', 'B.Sc. Mathematics', '3 Years', '12th Pass', 'Mathematics', 35000, 15000, 60000);
  insertCourse.run('Pharmacy', 'B.Pharm', '4 Years', '12th Pass (PCB/PCM)', 'Pharmacy', 95000, 50000, 180000);

  const insertTransport = db.prepare(`
    INSERT INTO transport (route_no, location, timing, pickup_points)
    VALUES (?, ?, ?, ?)
  `);
  insertTransport.run('12', 'City Bus Stand', '8:10 AM', 'Main Gate, Clock Tower');
  insertTransport.run('05', 'Railway Station', '7:45 AM', 'Station Square, Mall Road');

  const insertFacility = db.prepare(`
    INSERT INTO facilities (type, name, details, extra_info)
    VALUES (?, ?, ?, ?)
  `);
  insertFacility.run('Hostel', 'Boys Hostel', 'Available on campus, 24/7 security', 'Rules: No outing after 8 PM. Mess: Mon-Idli, Tue-Dosa');
  insertFacility.run('Canteen', 'Main Canteen', 'Timings: 8 AM - 6 PM', 'Items: Meals, Snacks, Beverages. Price: ₹20 - ₹80');
}

export default db;
