import gdscImage from "../assets/gdsc.jpeg";

export const roles = [
  {
    id: "galacticos-media",
    type: "professional",
    typeLabel: "Professional Experience",
    title: "Software Developer",
    company: "Galacticos Media",
    location: "Kurnool, Andhra Pradesh",
    period: "February 2026 – Present",
    summary:
      "Develop and maintain healthcare websites for clients, handling everything from implementation through to deployment and ongoing maintenance.",
    responsibilities: [
      "Develop and maintain healthcare websites using Next.js, TypeScript and Tailwind CSS.",
      "Translate client requirements into working implementations, accounting for SEO considerations and hosting limitations.",
      "Developed and deployed the Brain & Spine Centre website, converting a dynamic Next.js application into a static build because the available Hostinger plan did not support Node.js.",
      "Developed and deployed the Noble Multi Speciality Hospital website on Cloudflare Pages.",
      "Handle deployment and ongoing maintenance independently.",
      "Built a working prototype of a proposed hospital membership system — user registration, unique membership IDs, downloadable QR-coded cards and in-app card verification. This remains a prototype pending client approval.",
      "Built n8n automation workflows to publish content across Instagram, Facebook and YouTube.",
    ],
  },
  {
    id: "focusmate-personal",
    type: "personal",
    typeLabel: "Personal Project",
    title: "Software Engineer (Independent)",
    company: "FocusMate",
    location: "Self-directed",
    period: "Personal project",
    summary:
      "Designed and built a full-stack productivity application end to end — backend APIs, database design, authentication and deployment.",
    responsibilities: [
      "Built the backend with Node.js, Express.js and TypeScript, using MongoDB and Prisma ORM for data operations.",
      "Implemented JWT-based authentication and integrated Cloudinary for PDF uploads.",
      "Deployed the backend to Render and the frontend to Vercel, with UptimeRobot monitoring to reduce free-tier cold-start delays.",
      "Integrated an AI chat assistant through OpenRouter via Next.js API routes, separately from the Express backend.",
    ],
  },
];

export const achievements = [
  {
    id: "gdsc-hackathon",
    position: "2nd Place",
    title: "GDSC GPCET Hackathon",
    organization: "GDSC GPCET",
    year: "2024",
    description:
      "Our team's project placed second at the college GDSC hackathon, competing against more than 30 teams.",
    image: gdscImage,
    tags: ["React", "Node.js", "Team Work", "Problem Solving"],
  },
];

export const approachSteps = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "Start with the actual problem and the business requirements behind it, not with a preferred technology.",
  },
  {
    number: "02",
    title: "Explore the options",
    description:
      "Consider the technical solutions that could work before committing to one.",
  },
  {
    number: "03",
    title: "Evaluate the trade-offs",
    description:
      "Weigh complexity, cost, maintainability and the resources actually available.",
  },
  {
    number: "04",
    title: "Choose practically",
    description:
      "Pick the solution that fits the problem instead of overengineering it.",
  },
  {
    number: "05",
    title: "Build and iterate",
    description:
      "Build, test, deploy, and improve the result as real feedback comes in.",
  },
];

export const approachNote =
  "I enjoy exploring open-source tools and cost-effective infrastructure when it fits the problem. Exploring alternatives like OmniRoute — a way of routing AI development requests across providers — is part of that, not a platform I have built.";
