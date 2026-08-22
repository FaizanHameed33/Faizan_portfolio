"use client";

import { siteConfig } from "@/data/site";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function useTypewriter(text: string, speed = 70) {
  const [displayText, setDisplayText] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (displayText.length >= text.length) {
      setDone(true);
      return;
    }
    const timeout = setTimeout(() => {
      setDisplayText(text.slice(0, displayText.length + 1));
    }, speed);
    return () => clearTimeout(timeout);
  }, [displayText, text, speed]);

  return { displayText, done };
}

export default function Hero() {
  const { displayText, done } = useTypewriter(siteConfig.handle, 70);

  return (
    <section
      id="hero"
      className="hero"
      aria-labelledby="hero-heading"
      style={{ scrollMarginTop: "48px" }}
    >
      <div className="term-window">
        <div className="term-chrome">
          <div className="c c1" />
          <div className="c c2" />
          <div className="c c3" />
          <div className="title">
            {siteConfig.handle.split("-")[0]}@remote — zsh
          </div>
        </div>
        <div className="term-body">
          <div className="term-line">
            <span className="prompt">➜</span> <span className="cmd">~ whoami</span>
          </div>
          <div id="typed-out" className="term-line">
            {displayText}
            <span className="caret" aria-hidden="true" />
          </div>

          {done && (
            <motion.div
              className="hero-result"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 id="hero-heading" className="hero-name">
                {siteConfig.name}
              </h1>
              <div className="hero-role">{siteConfig.role}</div>
              <p className="hero-sub">{siteConfig.tagline}</p>

              <div className="status-pill">
                <span className="pulse" />
                status: {siteConfig.status}
              </div>

              <div className="hero-avatar">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/about/avatar.svg" alt={`${siteConfig.name} avatar`} />
                <div className="loc">
                  <b>location</b>
                  <br />
                  {siteConfig.location}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="scroll-hint">scroll to explore ↓</div>
    </section>
  );
}
