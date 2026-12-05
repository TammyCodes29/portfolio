// Edit this file to change what the site says. Leave a link or image as "" to hide it.
export const profile = {
  name: "Love Jinadu-Paul",
  role: "Frontend Developer",
  headline: "I turn ideas into web apps that feel alive.",
  intro: "From instant messaging to AI-assisted invoicing, I build responsive, production-ready products with React, Next.js and TypeScript, and carry them through to the backend and deployment.",
  email: "lovejp41@gmail.com",
  github: "https://github.com/TammyCodes29",
  linkedin: "https://linkedin.com/in/tammy29",
  resume: "/Love-Jinadu-Paul-CV.pdf",
};

export type Project = {
  title: string; status: string; summary: string; stack: string[];
  problem: string; highlights: string[];
  demo: string; code: string; demoNote: string; image: string;
};

export const projects: Project[] = [
  {
    title: "Imessage",
    status: "Real-time chat",
    summary: "A full-stack chat app with instant messaging, live online presence, image and video sharing, and a deeply customisable interface.",
    stack: ["React", "Tailwind CSS", "HeroUI", "Node.js", "Express", "MongoDB", "Socket.io", "Clerk", "ImageKit", "Render"],
    problem: "Conversations should arrive instantly and securely, without anyone refreshing the page.",
    highlights: [
      "Two-way messaging and presence tracking over Socket.io",
      "Clerk authentication protecting both routes and Express API endpoints",
      "Webhooks and scheduled cron jobs on the backend",
      "Light and dark mode, 11 chat themes, 13 wallpapers and optional keyboard sounds",
    ],
    demo: "https://imessage-ikdl.onrender.com/", code: "https://github.com/TammyCodes29/imessage", demoNote: "", image: "/imessage.webp",
  },
  {
    title: "Invoiq",
    status: "AI-powered SaaS",
    summary: "An invoice and client manager that lets freelancers create, send and track PDF invoices in NGN and USD.",
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "shadcn/ui", "PostgreSQL", "Prisma", "Clerk", "OpenRouter API", "Flutterwave"],
    problem: "Invoicing and chasing payments eats into the time freelancers could spend on client work.",
    highlights: [
      "AI-generated invoice line items and payment reminder emails",
      "Secure sign-in with each user's data isolated",
      "Type-safe database queries with Prisma",
      "Revenue dashboard with charts and overdue alerts",
    ],
    demo: "https://invoiq-jl.vercel.app/", code: "https://github.com/TammyCodes29/Invoiq", demoNote: "", image: "/invoiq.webp",
  },
  {
    title: "Anniversary Guestbook",
    status: "Live celebration app",
    summary: "A wedding anniversary site where guests leave messages and photos that appear instantly on every device.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
    problem: "Guests need one easy place to share wishes and photos and see everyone else's as they arrive.",
    highlights: [
      "Live message updates with Firestore",
      "Multi-format image uploads with Firebase Storage",
      "Custom lightbox built from reusable, typed components",
      "Responsive forms with validation and error handling",
    ],
    demo: "https://pg-po-anniversary-jl.vercel.app/", code: "https://github.com/TammyCodes29/web-app", demoNote: "", image: "/guestbook.webp",
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "shadcn/ui", "HeroUI", "Zustand"] },
  { group: "Backend and data", items: ["Node.js", "Express.js", "REST APIs", "Socket.io", "PostgreSQL", "Prisma", "MongoDB", "Firebase"] },
  { group: "Tools", items: ["Git", "GitHub", "Vite", "Clerk", "ImageKit", "Playwright", "Render", "VS Code"] },
];
