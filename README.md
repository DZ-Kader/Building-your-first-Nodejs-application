# Building Your First Node.js Application

A Node.js checkpoint covering built-in, local, and third-party modules.

## Setup

```bash
npm install
```

## Tasks

### Task 1 – Built-in Module (fs)
Reads `message.txt` using `fs.readFileSync` and prints it to the console.
```bash
node readFile.js
```

### Task 2 – Local Module (Report Generator)
A `reportGenerator.js` module exports `generateReport(name, scores)` which returns a formatted report with average score and pass/fail status (pass if average ≥ 10).
```bash
node main.js
```

### Task 3 – Third-Party Module (nodemailer)
Sends an email via Gmail SMTP using the `nodemailer` package.

**Before running**, open `emailSender.js` and replace:
- `your_email@gmail.com` → your Gmail address
- `your_app_password_here` → your [Gmail App Password](https://myaccount.google.com/apppasswords)
- `recipient@example.com` → the recipient's email

```bash
node emailSender.js
```
