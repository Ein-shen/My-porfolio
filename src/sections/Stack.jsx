import React from 'react'
import { TechIcon } from "../layout/Techicon";

// Core stack (matches the hero line) comes first in each group.
const stack = [
  {
    category: "Languages",
    items: ["JavaScript", "Typescript", "Python", "SQL", "PHP", "C", "C++", "Dart"],
  },
  {
    category: "Frontend",
    items: ["React", "Vite", "Tailwind CSS", "HTML", "CSS", "Bootstrap", "Jinja"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "Django"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "Supabase", "NeonDB", "Firebase"],
  },
  {
    category: "DevOps & Cloud",
    items: ["Docker", "CI/CD", "DevOps", "Vercel", "Render","Netlify", ],
  },
  {
    category: "Security",
    items: ["Kali Linux", "Firewall"],
  },
  {
    category: "CMS & No-Code",
    items: ["Bubble.io", "Bubble Version Control"],
  },
  {
    category: "Developer Tools",
    items: ["Git", "Figma", "Microsoft Teams", "Outlook"],
  },
];

export const Stack = () => {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative scroll-mt-20 overflow-hidden py-2"
    >
      <div className="container relative z-10 mx-auto animate-fade-in px-4 py-10 sm:px-6 md:px-12">
        <div className="mx-auto w-full max-w-[800px]">
          <div className="mb-10 sm:mb-12">
            <h2
              id="stack-heading"
              className="theme-text pt-1 font-mono text-xl font-medium tracking-tight"
            >
              Stack
            </h2>
            <p className="theme-muted mt-3 max-w-[60ch] text-sm text-muted-foreground">
              The tools, frameworks, and platforms I reach for — across the
              front end, back end, infrastructure, and security.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {stack.map(({ category, items }) => {
              const headingId = `stack-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

              return (
                <div key={category}>
                  <h3
                    id={headingId}
                    className="theme-text mb-3 font-mono text-sm font-medium"
                  >
                    {category}
                  </h3>

                  <ul aria-labelledby={headingId} className="flex flex-wrap gap-2">
                    {items.map((name) => (
                      <li
                        key={name}
                        className="theme-muted inline-flex items-center gap-2 text-muted-foreground rounded-lg border border-border px-2.5 py-1.5 font-mono text-sm transition-colors hover:border-muted-foreground sm:px-3"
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
  )
}