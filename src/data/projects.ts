export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "restaurant-website",
    title: "Restaurant Website",
    description:
      "A polished, conversion-focused restaurant website with menu showcase, reservations, and mobile-first design — built for a real client to drive foot traffic and online orders.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/projects/restaurant.svg",
    liveUrl: "#",
    featured: true,
  },
  {
    id: "whatsapp-crm",
    title: "WhatsApp CRM",
    description:
      "A customer relationship management platform integrated with WhatsApp — enabling businesses to manage leads, conversations, and follow-ups from a single dashboard.",
    tech: ["React", "Node.js", "WhatsApp API", "MongoDB"],
    image: "/projects/whatsapp-crm.svg",
    liveUrl: "#",
  },
  {
    id: "handflickai",
    title: "HandFlickAI",
    description:
      "An accessibility-focused AI application for sign language — featuring sign-to-text and text-to-sign translation to bridge communication gaps.",
    tech: ["React", "TypeScript", "AI/ML", "Node.js"],
    image: "/projects/handflickai.svg",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "totentrend",
    title: "TotenTrend",
    description:
      "A trend-driven e-commerce and content platform built to showcase products, track trends, and deliver a seamless shopping experience.",
    tech: ["Next.js", "Tailwind CSS", "Node.js", "PostgreSQL"],
    image: "/projects/totentrend.svg",
    liveUrl: "#",
  },
  {
    id: "bank-management",
    title: "Bank Management System",
    description:
      "A secure banking management system with account handling, transaction tracking, and role-based access — built for operational efficiency and data integrity.",
    tech: ["React", "Node.js", "PostgreSQL", "Express"],
    image: "/projects/bank-management.svg",
    liveUrl: "#",
  },
];
