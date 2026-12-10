import React from 'react'
import { TechIcon } from "../layout/Techicon";

const stack = [
  "Bubble.io",
  "Microsoft Teams",
  "DevOps",
  "Bubble Version Control",
  "Git",
  "Vite",
  "React",
  "Vercel",
  "HTML",
  "Tailwind CSS",
  "Supabase",
  "Jinja",
  "SQL",
  "PHP",
  "Python",
  "JavaScript",
  "C",
  "C++",
  "MySQL",
  "CSS",
  "Bootstrap",
  "Dart",
  "Kali Linux",
  "Firewall",
  "Figma",
  "Django",
  "Docker",
  "CI/CD",
  "NeonDB",
  "Render",
  "PostgreSQL",
  "Typescript",
  "Firebase",
  "Express",
  "Node.js",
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
          <div className="mb-10 sm:mb-16">
            <h2
              id="stack-heading"
              className="theme-text pt-1 font-mono text-xl font-medium tracking-tight"
            >
              Stack
            </h2>
          </div>

          <ul
            aria-labelledby="stack-heading"
            className="flex flex-wrap justify-center gap-2"
          >
            {stack.map((name) => (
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
      </div>
    </section>
  )
}