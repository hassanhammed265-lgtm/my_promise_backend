const nodemailer = require("nodemailer"); //company email service

//dispach email to user
const transporter = nodemailer.createTransport({
  // service: "gmail",
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

const sendEmail = async ({ to, subject, html }) => {
  try {
    await transporter.sendMail({
      from: `Book App Store <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });

    console.log(`  Email sent to ${to}`);
  } catch (error) {
    console.error(`failed to send email to ${to}`);
    throw error;
  }
};

const sendWelcomeEmail = async (email) => {
  await sendEmail({
    to: email,
    subject: "Welcome to the promise keeper App",
    html: `<h1>Welcome to the promise keeper App</h1>
        <p>We are excited to have you on board. Thank you for joining us!</p>`,
  });
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
};
