export type SkillCategory = {
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Framer Motion",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Authentication",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Figma",
      "Vercel",
      "Docker",
      "VS Code",
      "Postman",
    ],
  },
];
