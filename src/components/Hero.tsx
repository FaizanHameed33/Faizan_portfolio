"use client";

import { siteConfig } from "@/data/site";
import { motion } from "framer-motion";
import Link from "next/link";
import TypingEffect from "./TypingEffect";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center section-padding pt-32"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container-max relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
            {siteConfig.title}
          </p>

          <h1
            id="hero-heading"
            className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Full-stack developer.
            <br />
            <TypingEffect />
            <br />
            <span className="text-muted-foreground">Built right.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
            I build fast, polished web experiences for clients — from CRM
            platforms and banking systems to AI-powered accessibility tools and
            restaurant websites that convert.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              View Projects
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              Contact Me
            </Link>
          </div>

          <div className="mt-16 flex items-center gap-8 text-sm text-muted-foreground">
            <div>
              <span className="block font-heading text-2xl font-bold text-foreground">
                5+
              </span>
              Client Projects
            </div>
            <div className="h-8 w-px bg-border" aria-hidden="true" />
            <div>
              <span className="block font-heading text-2xl font-bold text-foreground">
                Full-Stack
              </span>
              Development
            </div>
            <div className="h-8 w-px bg-border" aria-hidden="true" />
            <div>
              <span className="block font-heading text-2xl font-bold text-foreground">
                Design
              </span>
              + Code
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
