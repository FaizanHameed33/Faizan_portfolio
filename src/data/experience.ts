export type ExperienceEntry = {
  time: string;
  tag: string;
  role: string;
  org: string;
  description: string;
};

export const experience: ExperienceEntry[] = [
  {
    time: "2025 — Present",
    tag: "current",
    role: "Full-Stack Software Engineer",
    org: "Remote · US-based product team",
    description:
      "Shipping features across the stack — React/Next.js on the frontend, Node.js services on the backend — for a live production platform.",
  },
  {
    time: "2023 — Present",
    tag: "freelance",
    role: "Freelance Full-Stack Developer",
    org: "Independent · direct clients",
    description:
      "Delivered end-to-end web & mobile products for real clients — CRM platforms, banking systems, AI-accessibility tools, and conversion-focused marketing sites.",
  },
  {
    time: "2022 — 2023",
    tag: "foundation",
    role: "Started building with the MERN stack",
    org: "Self-directed projects",
    description:
      "Shipped early full-stack projects to build a foundation in React, Node.js, and database design before moving into client work.",
  },
];
