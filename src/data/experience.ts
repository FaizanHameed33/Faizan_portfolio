export type ExperienceEntry = {
  time: string;
  tag: string;
  role: string;
  org: string;
  description: string;
};

export const experience: ExperienceEntry[] = [
  {
    time: "2026 — Present",
    tag: "Current",
    role: "Full-Stack Developer",
    org: "US-Based Company (Remote)",
    description:
      "Working across the full MERN stack on production features, API development, data modeling, and shipping UI to real users.",
  },
  {
    time: "June 2026",
    tag: "Milestone",
    role: "Graduated — Software Engineering",
    org: "",
    description: "Completed my degree in Software Engineering.",
  },
  {
    time: "Ongoing",
    tag: "Freelance",
    role: "Freelance Developer",
    org: "Independent (Remote)",
    description: "Taking on web and mobile projects outside full-time work.",
  },
];
