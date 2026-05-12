import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const createMailTransporter = () => {
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
  const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;

  const transporterConfig: any = {
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  };

  if (smtpHost.includes("gmail.com") || process.env.SMTP_SERVICE === "gmail") {
    transporterConfig.service = "gmail";
    transporterConfig.tls = { rejectUnauthorized: false };
    if (smtpPort === 587) {
      transporterConfig.requireTLS = true;
    }
  }

  return nodemailer.createTransport(transporterConfig);
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Book Class
  app.post("/api/book-class", async (req, res) => {
    const { 
      name, 
      email, 
      phone, 
      country, 
      platform, 
      level, 
      time, 
      packet, 
      message 
    } = req.body;

    try {
      const teacherEmail = "mohammadkamran1515@gmail.com";
      const transporter = createMailTransporter();

      // Email to teacher
      const teacherMailOptions = {
        from: `"Elite English Booking" <${process.env.SMTP_USER || email}>`,
        to: teacherEmail,
        subject: `New Class Booking: ${name} (${packet})`,
        html: `
          <h3>New Booking Details</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Country:</strong> ${country}</p>
          <p><strong>Preferred Platform:</strong> ${platform}</p>
          <p><strong>English Level:</strong> ${level}</p>
          <p><strong>Preferred Time:</strong> ${time}</p>
          <p><strong>Selected Package:</strong> ${packet}</p>
          <p><strong>Message:</strong> ${message}</p>
        `,
      };

      // Email to student
      const studentMailOptions = {
        from: `"Elite English Academy" <${teacherEmail}>`,
        to: email,
        subject: "Trial Lesson Booking Confirmation",
        html: `
          <h3>Booking Confirmation</h3>
          <p>Hi ${name},</p>
          <p>Thank you for booking a lesson with <strong>Elite English Academy</strong>!</p>
          <p>I have received your request for the <strong>${packet}</strong> and will get back to you shortly to confirm the schedule via <strong>${platform}</strong> or email.</p>
          <br/>
          <p>Best regards,<br/>Muhammad Kamran</p>
        `,
      };

      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        try {
          await transporter.sendMail(teacherMailOptions);
          await transporter.sendMail(studentMailOptions);
          res.status(200).json({ success: true, message: "Booking confirmed! Check your email." });
        } catch (mailError: any) {
          console.error("SMTP Mail Error (Booking):", mailError);
          let userMessage = `SMTP Error: ${mailError.message}. Check your SMTP settings and password.`;
          if (mailError.message.includes("Application-specific password required") || mailError.message.includes("Invalid login")) {
            userMessage = "Gmail App Password required. Please generate one in your Google Security settings, then update SMTP_PASS in the app settings.";
          }
          res.status(500).json({ 
            success: false, 
            message: userMessage 
          });
        }
      } else {
        console.log("SMTP not configured. Logging booking data:", req.body);
        res.status(200).json({ 
          success: true, 
          message: "IMPORTANT: SMTP is not configured. Please set SMTP_USER and SMTP_PASS in Settings to receive emails.",
          mock: true 
        });
      }
    } catch (error: any) {
      console.error("General Booking error:", error);
      res.status(500).json({ success: false, message: "Error processing booking: " + error.message });
    }
  });

  // API Route: Contact Form
  app.post("/api/contact", async (req, res) => {
    const { name, email, message } = req.body;
    try {
      const teacherEmail = "mohammadkamran1515@gmail.com";
      const transporter = createMailTransporter();

      const mailOptions = {
        from: `"Elite English Inquiry" <${process.env.SMTP_USER || "mohammadkamran1515@gmail.com"}>`,
        to: teacherEmail,
        replyTo: email,
        subject: `New Inquiry from ${name}`,
        html: `
          <h3>New Website Inquiry</h3>
          <p><strong>From:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
      };

      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        try {
          await transporter.sendMail(mailOptions);
          res.status(200).json({ success: true, message: "Message sent! I will get back to you soon." });
        } catch (mailError: any) {
          console.error("SMTP Mail Error (Contact):", mailError);
          let userMessage = `SMTP Error: ${mailError.message}. Check your SMTP settings and password.`;
          if (mailError.message.includes("Application-specific password required") || mailError.message.includes("Invalid login")) {
            userMessage = "Gmail App Password required. Please generate one in your Google Security settings, then update SMTP_PASS in the app settings.";
          }
          res.status(500).json({ 
            success: false, 
            message: userMessage 
          });
        }
      } else {
        console.log("SMTP not configured for contact form:", req.body);
        res.status(200).json({ 
          success: true, 
          message: "IMPORTANT: SMTP is not configured. Please set SMTP_USER and SMTP_PASS in Settings to receive emails.",
          mock: true 
        });
      }
    } catch (error: any) {
      console.error("General Contact error:", error);
      res.status(500).json({ success: false, message: "Error sending message: " + error.message });
    }
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
