import { Book, GraduationCap, Globe, MessageCircle, Clock, Users, ShieldCheck, Zap, Heart, Star } from "lucide-react";

export const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Courses", href: "#courses" },
  { name: "Platforms", href: "#platforms" },
  { name: "Pricing", href: "#pricing" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export const COURSES = [
  {
    title: "English Conversation",
    description: "Focus on fluency and natural speaking for daily life.",
    duration: "Flexible",
    level: "All Levels",
    icon: MessageCircle,
  },
  {
    title: "Business English",
    description: "Professional communication for meetings and emails.",
    duration: "12 Weeks",
    level: "Intermediate+",
    icon: Globe,
  },
  {
    title: "TOEIC Preparation",
    description: "Target high scores in Listening & Reading sections.",
    duration: "10 Weeks",
    level: "All Levels",
    icon: Star,
  },
  {
    title: "IELTS Speaking",
    description: "Intensive prep to achieve your target band score.",
    duration: "8 Weeks",
    level: "Intermediate",
    icon: GraduationCap,
  },
  {
    title: "One-on-One English Practice",
    description: "Build confidence with real-time feedback and correction.",
    duration: "Ongoing",
    level: "All Levels",
    icon: Users,
  },
  {
    title: "IT & Business English",
    description: "Technical communication mastery for digital professionals.",
    duration: "12 Weeks",
    level: "Intermediate+",
    icon: Globe,
  },
  {
    title: "English for Beginners",
    description: "Build a strong foundation from the very first step.",
    duration: "Ongoing",
    level: "Beginner",
    icon: Book,
  },
];

export const PRICING_PLANS = [
  {
    name: "Hourly Plan",
    price: "¥1,500",
    period: "per hour",
    features: [
      "One-on-one lesson",
      "Flexible timing",
      "Speaking practice",
      "Personalized lesson",
    ],
    cta: "Book Hourly",
    popular: false,
  },
  {
    name: "Weekly Plan",
    price: "¥6,000",
    period: "per week",
    features: [
      "4 lessons weekly",
      "Homework support",
      "Vocabulary training",
      "Conversation practice",
    ],
    cta: "Start Weekly",
    popular: false,
  },
  {
    name: "Monthly Plan",
    price: "¥24,000",
    period: "per month",
    features: [
      "16 lessons monthly",
      "Customized roadmap",
      "Daily speaking improvement",
      "Progress tracking",
      "Priority scheduling",
      "Extra support",
    ],
    cta: "Most Popular",
    popular: true,
  },
];

export const PLATFORMS = [
  { name: "Zoom", description: "Standard high-quality video for serious learning sessions.", icon: "https://www.vectorlogo.zone/logos/zoomus/zoomus-icon.svg" },
  { name: "Skype", description: "Reliable and classic desktop/mobile communication.", icon: "https://www.vectorlogo.zone/logos/skype/skype-icon.svg" },
  { name: "WhatsApp", description: "Perfect for quick, casual conversation practice.", icon: "https://www.vectorlogo.zone/logos/whatsapp/whatsapp-icon.svg" },
  { name: "LINE", description: "Direct and easy for students in Japan.", icon: "https://www.vectorlogo.zone/logos/line/line-icon.svg" },
  { name: "Google Meet", description: "Secure and browser-based, no install needed.", icon: "https://www.gstatic.com/images/branding/product/1x/meet_2020q4_48dp.png" },
];

export const WHY_CHOOSE_US = [
  { title: "One-on-One", description: "100% focus on your specific learning needs. 個人に合わせた1対1のレッスン。", icon: Users },
  { title: "Flexible Schedule", description: "Book lessons at times that fit your life. あなたの生活に合わせた柔軟なスケジュール。", icon: Clock },
  { title: "Personalized", description: "Lessons tailored to your interests and goals. あなたの興味や目標に合わせたレッスン。", icon: Heart },
  { title: "Proven Results", description: "Improve your speaking confidence fast. 確かな成果、話す自信がすぐに向上します。", icon: Star },
];

export const TESTIMONIALS = [
  {
    name: "Yuki Tanaka",
    role: "Office Worker",
    content: "Kamran is an amazing teacher. He understands the difficulties Japanese students face and makes lessons fun and easy to follow.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=yuki",
  },
  {
    name: "Kenji Sato",
    role: "University Student",
    content: "My IELTS score improved significantly after just a few months of lessons. The speaking feedback was invaluable.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=kenji",
  },
  {
    name: "Emi Hirose",
    role: "Traveler",
    content: "I used to be afraid of speaking English, but now I feel confident for my upcoming trip to London!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=emi",
  },
];

export const FAQS = [
  { question: "Are classes online?", answer: "Yes, all our classes are conducted 100% online through your preferred platform (Zoom, Skype, etc.)." },
  { question: "Which platforms are supported?", answer: "We support Zoom, Skype, WhatsApp, LINE, and Google Meet." },
  { question: "Can beginners join?", answer: "Absolutely! We specialize in teaching students at all levels, including absolute beginners." },
  { question: "Is there a free trial?", answer: "Yes, you can book a 20-minute free trial lesson to discuss your goals and experience the teaching style." },
  { question: "How do payments work?", answer: "Payments can be made via Bank Transfer, PayPay, or Cash in Japan." },
];
