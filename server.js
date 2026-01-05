const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const nodemailer = require("nodemailer");
const db = require("./db");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// REGISTER
app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  db.query("INSERT INTO users(name,email,password) VALUES(?,?,?)",
    [name, email, hash],
    err => err ? res.status(400).json(err) : res.json({ message: "Registered" })
  );
});

// LOGIN
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err || !result.length) return res.status(400).json({ message: "User not found" });

    const valid = await bcrypt.compare(password, result[0].password);
    if (!valid) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign({ id: result[0].id }, process.env.JWT_SECRET);
    res.json({ token });
  });
});

// SAVE SMTP CONFIG
app.post("/api/smtp", auth, (req, res) => {
  const { host, port, secure, smtp_email, smtp_password } = req.body;

  db.query(
    "INSERT INTO smtp_config(user_id,host,port,secure,smtp_email,smtp_password) VALUES(?,?,?,?,?,?)",
    [req.user.id, host, port, secure, smtp_email, smtp_password],
    err => err ? res.status(400).json(err) : res.json({ message: "SMTP Saved" })
  );
});

// SEND EMAIL
app.post("/api/send", auth, (req, res) => {
  const { to, subject, text } = req.body;

  db.query("SELECT * FROM smtp_config WHERE user_id=?", [req.user.id], (err, config) => {
    if (err || !config.length) return res.status(400).json({ message: "SMTP not set" });

    const c = config[0];

    const transporter = nodemailer.createTransport({
      host: c.host,
      port: c.port,
      secure: c.secure,
      auth: {
        user: c.smtp_email,
        pass: c.smtp_password
      }
    });

    transporter.sendMail({
      from: c.smtp_email,
      to,
      subject,
      text
    }, err => {
      if (err) return res.status(500).json(err);

      db.query(
        "INSERT INTO sent_emails(user_id,recipient,subject,message) VALUES(?,?,?,?)",
        [req.user.id, to, subject, text]
      );

      res.json({ message: "Email Sent" });
    });
  });
});

// VIEW SENT EMAILS
app.get("/api/sent", auth, (req, res) => {
  db.query("SELECT * FROM sent_emails WHERE user_id=?", [req.user.id], (err, result) => {
    res.json(result);
  });
});

app.listen(5000, () => console.log("Server running at http://localhost:5000"));
