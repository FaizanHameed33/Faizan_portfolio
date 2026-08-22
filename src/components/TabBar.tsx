"use client";

import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function TabBar() {
  const [activeId, setActiveId] = useState<string>(siteConfig.navLinks[0].id);

  useEffect(() => {
    const sections = siteConfig.navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="tabbar" aria-label="Section navigation">
      <a href="#hero" className="brand">
        {siteConfig.handle.split("-")[0]}
        <span>.dev</span>
      </a>
      {siteConfig.navLinks.map((link) => (
        <a
          key={link.id}
          href={link.href}
          className={cn("tab", activeId === link.id && "active")}
        >
          <span className="dot" />
          {link.label}
        </a>
      ))}
    </nav>
  );
}
