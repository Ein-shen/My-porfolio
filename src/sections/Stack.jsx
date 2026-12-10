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
   
        <div id="stack" className="mx-auto max-w-[800px] scroll-mt-24 pt-7 animate-fade-in">
          <div className="mb-10 ">
            <h2
              id="stack-heading"
              className="theme-text pt-1 font-mono text-lg font-medium tracking-tight"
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
  )
}
