import focusmateImage from "../assets/focusmate.png";

export const featuredProject = {
  id: "focusmate",
  eyebrow: "Featured / Personal Project",
  title: "FocusMate",
  tagline: "Full-stack productivity application",
  description:
    "FocusMate is a productivity application I designed and built end to end — a single place to plan the day, focus in timed blocks, take visual notes, keep study videos organised, and store reference documents.",
  liveUrl: "https://focus-mate-fe.vercel.app/",
  repoUrl: "https://github.com/JagguJagadeesh/FocusMate-BE",
  image: focusmateImage,
  tech: [
    "TypeScript",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Prisma ORM",
    "JWT",
    "Cloudinary",
    "Render",
    "Vercel",
  ],
  backendContributions: [
    "Developed the backend APIs with Node.js, Express.js and TypeScript.",
    "Used MongoDB for all database operations.",
    "Implemented JWT-based authentication for user sessions.",
    "Integrated Cloudinary to handle PDF file uploads and storage.",
    "Deployed the backend on Render's free tier and the frontend on Vercel.",
    "Configured UptimeRobot scheduled monitoring to ping the backend periodically, reducing the delays caused by Render's free-tier sleep behaviour.",
  ],
  features: [
    "Pomodoro focus timer",
    "Visual note-taking built on the Excalidraw React library",
    "Daily scheduler for planning activities",
    "YouTube study playlists — add video links and play them inside the app",
    "PDF library for uploading and accessing study documents",
  ],
  aiFeature: {
    title: "AI ChatMate",
    description:
      "An AI chat assistant integrated through OpenRouter, implemented via Next.js API routes separately from the Express backend. It is an integration with third-party models — not a trained or custom-built AI model.",
  },
};

export const clientProjects = [
  {
    id: "brain-and-spine",
    title: "Brain & Spine Centre",
    status: "live",
    statusLabel: "Live",
    context: "Client project developed at Galacticos Media",
    description:
      "Healthcare website for the Brain & Spine Centre, built with Next.js, TypeScript and Tailwind CSS. Converted from a dynamic Next.js application into a static build because the client's Hostinger plan did not support Node.js.",
    url: "https://brainandspinecentre.in/",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    notes: ["Deployed as a static build on Hostinger due to hosting limitations"],
  },
  {
    id: "noble-multi",
    title: "Noble Multi Speciality Hospital",
    status: "live",
    statusLabel: "Live",
    context: "Client project developed at Galacticos Media",
    description:
      "Hospital website deployed on Cloudflare Pages. Also developed a working prototype of a proposed hospital membership system with user registration, unique membership IDs, downloadable QR-coded cards and in-app card verification.",
    url: "https://noblemultispecialityhospital.in/",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
    notes: [
      "Membership system is a prototype pending client approval",
      "Deployed using Cloudflare Pages",
    ],
  },
  {
    id: "galacticos-media",
    title: "Galacticos Media Website",
    status: "in-development",
    statusLabel: "In development",
    context: "Preview build",
    description:
      "Website for Galacticos Media, the agency I work with. Currently in development — a preview deployment is available, and the site is not yet finished or launched.",
    url: "https://galacticos-media-website.vercel.app/",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    notes: ["Work in progress — preview deployment only"],
  },
  {
    id: "sanjeevani",
    title: "Sanjeevani Hospital Website",
    status: "in-development",
    statusLabel: "In development",
    context: "Preview build",
    description:
      "Hospital website currently in development. A preview deployment is available while the build is ongoing — this is not a completed client project.",
    url: "https://sanjeevani-hospital-website-ashy.vercel.app/",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    notes: ["Work in progress — preview deployment only"],
  },
];
