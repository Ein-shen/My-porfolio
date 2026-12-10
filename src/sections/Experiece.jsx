import { TechIcon } from "../layout/Techicon";


/* ------------------------------------------------------------------
   Data
------------------------------------------------------------------ */
const experiences = [
  {
    title: "On-the-Job Training (OJT)",
    period: "Dec 2025 - Feb 2026",
    role: "Web Developer Intern",
    company: "Jairosoft Inc.",
   
    technology: [
      "Bubble.io",
      "Microsoft Teams",
      "DevOps",
      "Bubble Version Control",
      // "TypeScript",
      // "React",
    ],
    current: false,
  },
];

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


/* ------------------------------------------------------------------
   Component
------------------------------------------------------------------ */
export const Experience = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-20 overflow-hidden py-2"
    >
      <div className="container relative z-10 mx-auto animate-fade-in px-4 py-10 sm:px-6 md:px-12">
        {/* Experience */}
        <div className="mx-auto w-full max-w-[800px]">
          <div className="mb-10 sm:mb-16">
            <h2
              id="experience-heading"
              className="theme-text pt-1 font-mono text-xl font-medium tracking-tight"
            >
              Experience
            </h2>
          </div>

          <div className="relative">
            {experiences.map((exp) => (
              <article key={`${exp.company}-${exp.period}`} className=" ">
                {/* Fixed 6rem date column keeps content aligned with other sections */}
                  <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-x-4 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-x-8 lg:gap-x-20 xl:gap-x-40">
                  <span className="theme-muted text-muted-foreground font-mono text-xs font-medium sm:text-sm">
                    {exp.period}
                  </span>

                  <div className="flex min-w-0 flex-col">
                    <h3 className="theme-text text-lg sm:text-xl font-mono break-words">
                      {exp.role}
                    </h3>

                    <p className="theme-muted font-bold pt-3 text-sm sm:text-base text-muted-foreground">
                      {exp.company}
                    </p>

                    {/* Icon-only tech stack: title attr keeps names accessible via tooltip */}
                    <ul className="flex flex-wrap gap-2 pt-2 text-muted-foreground">
                      {exp.technology.map((name) => (
                        <li
                          key={name}
                          title={name}
                          className="theme-muted inline-flex text-muted-foreground rounded-full transition-colors p-2 hover:border-muted-foreground hover:bg-muted"
                        >
                          <TechIcon name={name} className="h-4 w-4  shrink-0" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        
      </div>
    </section>
  );
};