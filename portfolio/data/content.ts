// Edit this file to change what the site says. Leave a link or image as "" to hide it.
export const profile = {
  name: "Love Jinadu-Paul",
  role: "Full-stack Software Engineer",
  siteUrl: "https://lovejp1.cv",
  headline: "I build thoughtful products, end to end.",
  intro: "I'm Love Jinadu-Paul, a full-stack software engineer building responsive interfaces, practical APIs, and product details with React, Next.js, TypeScript, and Node.js.",
  email: "lovejp41@gmail.com",
  github: "https://github.com/TammyCodes29",
  linkedin: "https://linkedin.com/in/tammy29",
  resume: "/Love-Jinadu-Paul-CV.pdf",
};

export type Project = {
  title: string; status: string; summary: string; stack: string[];
  problem: string; highlights: string[];
  demo: string; code: string; demoNote: string; image: string; imageFit?: "cover" | "contain";
};

export const projects: Project[] = [
  {
    title: "Signalist",
    status: "Stock research platform",
    summary: "A stock-market workspace for searching companies, following a personal watchlist, and reviewing price data, charts, and market news.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "MongoDB", "Mongoose", "Better Auth", "Finnhub", "TradingView", "Inngest", "Nodemailer"],
    problem: "Investors often need one place to follow a company, review market context, and keep an eye on price or volume thresholds.",
    highlights: [
      "Finnhub-powered company search, quotes, fundamentals, company news, and an earnings calendar",
      "Interactive TradingView charts, company profiles, financials, market overview, and stock heatmap",
      "Personal watchlists with saved notes and dedicated company detail pages",
      "Scheduled price and volume alert workflows with email notifications",
    ],
    demo: "https://stock-app-jl.vercel.app/", code: "https://github.com/TammyCodes29/stock_app",
    demoNote: "Sign-in is required to explore the dashboard.", image: "/signalist-dashboard.png", imageFit: "contain",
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
    title: "iMessage",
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
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "shadcn/ui", "HeroUI", "Zustand"] },
  { group: "Backend and data", items: ["Node.js", "Express.js", "REST APIs", "Socket.io", "PostgreSQL", "Prisma", "MongoDB", "Firebase"] },
  { group: "Tools and integrations", items: ["Git", "GitHub", "Playwright", "Better Auth", "Finnhub", "TradingView", "Inngest", "Nodemailer", "Render", "VS Code"] },
];
