import { TechIcon } from "../layout/Techicon";

/* ------------------------------------------------------------------
   Data
   highlights: 2-3 short lines on what you built or shipped (hidden if empty)
------------------------------------------------------------------ */
const experiences = [
  {
    period: "Dec 2025 - Feb 2026",
    role: "Web Developer Intern",
    company: "Jairosoft Inc.",
    highlights: [
      // TODO: e.g. "Built [feature] in Bubble.io, which [result]."
    ],
    technology: [
      "Bubble.io",
      "Microsoft Teams",
      "DevOps",
      "Bubble Version Control",
    ],
  },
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
              <article key={`${exp.company}-${exp.period}`} className="pb-10">
                {/* Fixed 6rem date column keeps content aligned with other sections */}
                <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-x-4 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-x-8 lg:gap-x-20 xl:gap-x-40">
                  <span className="theme-muted font-mono text-xs font-medium text-muted-foreground sm:text-sm">
                    {exp.period}
                  </span>

                  <div className="flex min-w-0 flex-col">
                    {/* Title: mono, medium, same as the section headings */}
                    <h3 className="theme-text break-words font-mono text-lg font-medium tracking-tight sm:text-xl">
                      {exp.role}
                    </h3>

                    {/* Organization: small mono label */}
                    <p className="theme-muted pt-2 font-mono text-sm text-muted-foreground sm:text-base">
                      {exp.company}
                    </p>

                    {/* Details: sans, like the hero bio */}
                    {exp.highlights.length > 0 && (
                      <ul className="theme-muted list-disc space-y-1.5 pl-5 pt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {exp.highlights.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    )}

                    {/* Icon-only tech: title attr keeps names accessible via tooltip */}
                    <ul className="flex flex-wrap gap-2 pt-3 text-muted-foreground">
                      {exp.technology.map((name) => (
                        <li
                          key={name}
                          title={name}
                          className="theme-muted inline-flex rounded-full p-2 text-muted-foreground transition-colors hover:border-muted-foreground hover:bg-muted"
                        >
                          <TechIcon name={name} className="h-4 w-4 shrink-0" />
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