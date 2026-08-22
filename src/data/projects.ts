export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    id: "4guys-restaurant",
    title: "4Guys Restaurant",
    description:
      "A restaurant website showcasing menu, ambience, and ordering info with a clean, modern layout.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://4-guys-restaurant.vercel.app",
    githubUrl: "https://github.com/FaizanHameed33/4Guys_restaurant",
  },
  {
    id: "executive-restaurant",
    title: "Executive Restaurant",
    description:
      "A fine-dining restaurant site built with Next.js and TypeScript for a polished, premium feel.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://executive-resaurant.vercel.app",
    githubUrl: "https://github.com/FaizanHameed33/ExecutiveResaurant",
  },
  {
    id: "meseta-coffee",
    title: "Meseta Coffee",
    description:
      "A café landing page with a warm, product-led design for a coffee brand's online presence.",
    tech: ["HTML5", "CSS3"],
    liveUrl: "https://meseta-coffee.vercel.app",
    githubUrl: "https://github.com/FaizanHameed33/-Meseta-Coffee-",
  },
];
