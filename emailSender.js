const nodemailer = require('nodemailer');

// Create a transporter using Gmail SMTP
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your_email@gmail.com',      // Replace with your Gmail address
    pass: 'your_app_password_here',    // Replace with your Gmail App Password
  },
});

// Define mail options
const mailOptions = {
  from: 'your_email@gmail.com',        // Replace with your Gmail address
  to: 'recipient@example.com',         // Replace with the recipient's email
  subject: 'Test Email from Node.js',
  text: 'Hello! This email was sent using Node.js and the nodemailer package.',
};

// Send the email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('Error sending email:', error);
  } else {
    console.log('Email sent successfully! Message ID:', info.messageId);
  }
});
