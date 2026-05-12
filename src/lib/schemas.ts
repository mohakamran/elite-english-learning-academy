import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  country: z.string().optional(),
  platform: z.enum(["Zoom", "Skype", "WhatsApp", "LINE", "Google Meet"]),
  level: z.enum(["Beginner", "Intermediate", "Advanced", "IELTS"]),
  time: z.string().optional(),
  packet: z.enum(["Hourly Plan", "Weekly Plan", "Monthly Plan"]),
  message: z.string().optional(),
});

export type BookingValues = z.infer<typeof bookingSchema>;

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

export type ContactValues = z.infer<typeof contactSchema>;
