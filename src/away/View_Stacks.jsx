import React from "react";
import { TechIcon } from "../layout/Techicon";

// Core stack first in every group, so the order matches your hero line.
// Names must match the keys TechIcon expects (e.g. "Typescript", "Node.js").
const stackGroups = [
  {
    title: "Languages",
    items: ["JavaScript", "Typescript", "Python", "SQL", "PHP", "C", "C++", "Dart"],
  },
  {
    title: "Frontend",
    items: ["React", "Vite", "Tailwind CSS", "HTML", "CSS", "Bootstrap", "Jinja"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "Django"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "NeonDB", "Supabase", "Firebase"],
  },
  {
    title: "DevOps & Deployment",
    items: ["Docker", "CI/CD", "DevOps", "Vercel", "Render"],
  },
  {
    title: "Tools & Design",
    items: ["Git", "Figma"],
  },
  {
    // Candidates to move into your internship entry or delete entirely.
    title: "Low-code & Collaboration",
    items: ["Bubble.io", "Bubble Version Control", "Microsoft Teams"],
  },
  {
    title: "Security",
    items: ["Kali Linux", "Firewall"],
  },
];

export const ViewTechStack = () => {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative scroll-mt-20 overflow-hidden py-2"
    >
      <div className="container relative z-10 mx-auto animate-fade-in px-4 py-10 sm:px-6 md:px-12">
        <div className="mx-auto w-full max-w-[800px]">
          <div className="mb-10 sm:mb-16">
            <h2
              id="stack-heading"
              className="theme-text pt-1 font-mono text-xl font-medium tracking-tight"
            >
              Stack
            </h2>
          </div>

          <div className="flex flex-col gap-8">
            {stackGroups.map((group) => {
              const headingId = `stack-${group.title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")}`;

              return (
                <div
                  key={group.title}
                  className="flex flex-col gap-3 sm:flex-row sm:gap-6"
                >
                  <h3
                    id={headingId}
                    className="theme-text font-mono text-sm font-medium sm:w-44 sm:shrink-0 sm:pt-1.5"
                  >
                    {group.title}
                  </h3>

                  <ul
                    aria-labelledby={headingId}
                    className="flex flex-wrap gap-2"
                  >
                    {group.items.map((name) => (
                      <li
                        key={name}
                        className="theme-muted inline-flex items-center gap-2 rounded-lg border border-border px-2.5 py-1.5 font-mono text-sm text-muted-foreground transition-colors hover:border-muted-foreground sm:px-3"
                      >
                        <TechIcon name={name} className="h-4 w-4 shrink-0" />
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};