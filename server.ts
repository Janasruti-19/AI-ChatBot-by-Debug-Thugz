import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import db from "./src/database.ts";
import multer from "multer";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname)
  }
});
const upload = multer({ storage: storage });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/courses", (req, res) => {
    const courses = db.prepare("SELECT * FROM courses").all();
    res.json(courses);
  });

  app.post("/api/courses", (req, res) => {
    const { category, name, duration, eligibility, departments, fee_general, fee_reservation, fee_management } = req.body;
    const info = db.prepare(`
      INSERT INTO courses (category, name, duration, eligibility, departments, fee_general, fee_reservation, fee_management)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(category, name, duration, eligibility, departments, fee_general, fee_reservation, fee_management);
    res.json({ id: info.lastInsertRowid });
  });

  app.get("/api/transport", (req, res) => {
    const transport = db.prepare("SELECT * FROM transport").all();
    res.json(transport);
  });

  app.get("/api/facilities", (req, res) => {
    const facilities = db.prepare("SELECT * FROM facilities").all();
    res.json(facilities);
  });

  app.get("/api/rules", (req, res) => {
    const rules = db.prepare("SELECT * FROM rules").all();
    res.json(rules);
  });

  app.get("/api/events", (req, res) => {
    const events = db.prepare("SELECT * FROM events").all();
    res.json(events);
  });

  app.get("/api/clubs", (req, res) => {
    const clubs = db.prepare("SELECT * FROM clubs").all();
    res.json(clubs);
  });

  // Admin update routes
  app.post("/api/admin/update-data", (req, res) => {
    // Generic update endpoint for simplicity in this demo
    const { table, data } = req.body;
    // In a real app, you'd validate and use parameterized queries carefully
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
