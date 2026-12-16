const Educ = [
  {
    period: "2022-2026",
    course: "Bachelor of Science in Information Technology",
    school: "Southway College of Technology",
    award: "Cum Laude",
  },
];

export const Education = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative scroll-mt-20 overflow-hidden py-2"
    >
      <div className="container relative z-10 mx-auto animate-fade-in px-4 py-10 sm:px-6 md:px-12">
        <div className="mx-auto w-full max-w-[800px]">
          {/* Header */}
          <div className="mb-10 sm:mb-16">
            <h2
              id="education-heading"
              className="theme-text pt-1 font-mono text-xl font-medium tracking-tight"
            >
              Education
            </h2>
          </div>

          <div className="relative">
            {Educ.map((edu) => (
              <article key={`${edu.school}-${edu.period}`} className="pb-10">
                {/* Fixed 6rem date column keeps content aligned with other sections */}
                <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-x-4 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-x-8 lg:gap-x-20 xl:gap-x-40">
                  <span className="theme-muted font-mono text-xs font-medium text-muted-foreground sm:text-sm">
                    {edu.period}
                  </span>

                  <div className="flex min-w-0 flex-col">
                    {/* Title: mono, medium, same as Experience */}
                    <h3 className="theme-text break-words font-mono text-lg font-medium tracking-tight sm:text-xl">
                      {edu.course}
                    </h3>

                    {/* Organization: small mono label, same as Experience */}
                    <p className="theme-muted pt-2 font-mono text-sm text-muted-foreground sm:text-base">
                      {edu.school}
                    </p>

                    {/* Award */}
                    {edu.award && (
                      <p className="theme-text pt-3 font-mono text-xs font-medium sm:text-sm">
                        {edu.award}
                      </p>
                    )}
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