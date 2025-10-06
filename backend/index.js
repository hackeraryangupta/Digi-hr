const express = require("express");
const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Configure transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

app.get('/', (req, res) => {
  res.send('Backend API is running');
});


// POST route to approve applicant
app.post("/api/applicants/approve", async (req, res) => {
  const { name, email } = req.body;

  try {
    // Send email to applicant
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "🎉 You're Hired!",
      text: `Hi ${name},\n\nCongratulations! You've been selected for the job. Our team will contact you soon.`,
    });

    // Notify admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: "✅ Applicant Approved",
      text: `You have approved the applicant: ${name} (${email}).`,
    });

    res.status(200).json({ message: "Approval emails sent successfully!" });
  } catch (error) {
    console.error("Error sending emails:", error);
    res.status(500).json({ error: "Email sending failed." });
  }
});

// POST route to reject applicant
app.post("/api/applicants/reject", async (req, res) => {
  const { name, email } = req.body;

  try {
    // Send email to applicant
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "📩 Application Update",
      text: `Hi ${name},\n\nThank you for applying. Unfortunately, you were not selected. Please try again in the future.`,
    });

    // Notify admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL,
      subject: "❌ Applicant Rejected",
      text: `You have rejected the applicant: ${name} (${email}).`,
    });

    res.status(200).json({ message: "Rejection emails sent successfully!" });
  } catch (error) {
    console.error("Error sending emails:", error);
    res.status(500).json({ error: "Email sending failed." });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

