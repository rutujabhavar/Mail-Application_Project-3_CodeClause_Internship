📧 Mail Sending System

A user-friendly mail sending web application that allows users to configure their own SMTP credentials (or use third-party mail providers), send emails directly from the application, and view previously sent emails in a dedicated Sent Emails section.

🚀 Aim

To develop a secure and configurable mail sending system where users can:

✔ Log in

✔ Set up SMTP / email provider configuration

✔ Send emails

✔ View sent email history

📝 Project Description

This application enables users to configure email server settings such as SMTP host, port, username, and password — or connect to supported email providers. Once configured, users can compose and send emails directly through the application and track delivery history in a Sent Folder Dashboard.

The goal is to provide an intuitive UI and a reliable backend to manage emails securely.


🛠️ Tech Stack


You may implement the project using any of the following:

🔹 Frontend (any one)

Angular

React

Vue.js

HTML, CSS, JavaScript

Dart (Flutter Web)

🔹 Backend (any one)

Go

Java

PHP

Node.js (optional addition)

🔹 Database

MySQL

🔹 Email Integration

SMTP

Gmail SMTP / Outlook / Custom Mail Providers

⭐ Key Features

🔐 User Authentication

Login / Logout

Secure session handling

⚙️ SMTP Configuration

Configure mail server details

Save user-specific settings

✉️ Send Emails

Compose & send emails

Attachments (optional)

📁 Sent Emails Folder

View email history

Store timestamp, recipient, subject, status

🛡️ Security

Hashed passwords

Encrypted SMTP credentials (recommended)

📂 Folder Structure (Example)
project-root
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── config/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── database/
│   └── schema.sql
│
└── README.md

🗄️ Database Schema (Example — MySQL)

users(id, name, email, password_hash)
smtp_config(id, user_id, host, port, username, password, secure)
sent_emails(id, user_id, to_email, subject, body, status, created_at)

⚙️ Environment Variables (Example)

DB_HOST=

DB_USER=

DB_PASSWORD=

DB_NAME=

SMTP_HOST=

SMTP_PORT=

SMTP_USER=

SMTP_PASS=


(Use per-user SMTP storage instead if preferred)

▶️ Getting Started

1️⃣ Clone the repository

git clone https://github.com/your-username/mail-sending-system.git
cd mail-sending-system

2️⃣ Install frontend dependencies

cd frontend
npm install

3️⃣ Install backend dependencies

(depending on tech stack — e.g., Node/Java/PHP/Go)

4️⃣ Configure database & env variables
5️⃣ Run the backend server
npm start


(or framework-specific command)

6️⃣ Run the frontend
npm start

🔒 Security Recommendations

Never store raw SMTP passwords

Use environment variables or encrypted storage

Enable SSL/TLS for SMTP

Hash user passwords (bcrypt recommended)

📸 Screens (Suggested)

✔ Login Page

✔ SMTP Configuration Page

✔ Compose Email Page

✔ Sent Emails Dashboard

(Add screenshots when available)

🏗️ Future Enhancements

📎 Attachments

📊 Email analytics

📨 Inbox sync

👥 Contact management

🔔 Delivery notifications
