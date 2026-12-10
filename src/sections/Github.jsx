import React from 'react'

export const Github = () => {
  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="relative scroll-mt-20 overflow-hidden py-2"
    >
      <div className="container relative z-10 mx-auto animate-fade-in px-4 py-10 sm:px-6 md:px-12">
        <div className="mx-auto w-full max-w-[800px]">
          <div className="mb-10">
            <h2
              id="github-heading"
              className="theme-text pt-1 font-mono text-xl font-medium tracking-tight"
            >
              1,849 contributions Last 2026
            </h2>
          </div>

          <a
            href="https://github.com/Ein-shen?tab=overview&from=2026-07-01&to=2026-07-22"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full cursor-pointer"
          >
            <img
              src="/conti.png"
              alt="Ein-shen's GitHub stats"
              className="rounded-lg w-full h-auto"
            />
          </a>
        </div>
      </div>
    </section>
  )
}