
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import { TechIcon } from "../layout/Techicon";

// Images are served from /public using root-relative paths.
// Replace ONLY the `const projects = [...]` array in your Projects file with this.
// Everything below it (ProjectCard, Projects) stays exactly the same.

const projects = [
  {
    title: "Lazeu",
    tit: "Lazeu — Collaborative Learning & AI-Powered Study Platform",
    description: [
      "Turn your notes into decks, and your decks into study sessions. Lazeu is a study platform where learning is social, organized, and AI-assisted.",
      "Built flashcards, interactive quizzes, study session tracking, and task management so everything a student needs lives in one place.",
      "Added social learning features including user profiles, friend requests, shared study decks, and real-time messaging to make studying collaborative.",
      "Integrated Google's Gemini AI as a built-in study assistant, using React, Supabase, and Tailwind CSS.",
    ],
    image: "/green.png",
    tags: [
      "React",
      "Supabase",
      "Tailwind CSS",
      "HTML",
      "Vite",
      "Netlify",
      "Docker",
      "CI/CD",
      "Git",
    ],
    github: "https://github.com/Ein-shen/CS50-Laze",
    live: "https://lazeu.netlify.app/",
  },
  {
    title: "ExpenseKontrol",
    tit: "ExpenseKontrol — Personal Finance Management System",
    description: [
      "Your money, your plan, your control. ExpenseKontrol brings income, expenses, accounts, and scheduled payments into one clear dashboard.",
      "Built financial dashboards with summary cards, category-based charts, and spending analytics that show where your money actually goes.",
      "Secured the Express REST API with Firebase Authentication so only signed-in users can access their financial data.",
      "Designed the PostgreSQL database (hosted on NeonDB) to persist transactions, accounts, and scheduled payments, and deployed the app on Render.",
    ],
    image: "/o.png",
    tags: [
      "HTML",
      "Tailwind CSS",
      "PostgreSQL",
      "React",
      "Vite",
      "Express",
      "Docker",
      "Render",
      "NeonDB",
      "CI/CD",
      "Git",
      "NodeJS",
      "Firebase",
    ],
    github: "https://github.com/Ein-shen/Finance_tracker",
    live: "https://expensekontrol.onrender.com/",
  },
  {
    title: "Pikol League",
    tit: "Pikol League — Tournament Management System",
    description: [
      "One platform to manage your play and your tournaments, from player sign-up all the way to the final bracket.",
      "Supports Open Play, Single Elimination, and multiple bracket formats, so organizers can run the event style they want.",
      "Implemented tournament creation, player matching, tournament dashboards, and bracket management workflows.",
      "Designed REST API endpoints and authentication middleware with Express, backed by PostgreSQL for reliable relational data.",
    ],
    image: "/pik.png",
    tags: [
      "PostgreSQL",
      "Git",
      "HTML",
      "CSS",
      "Docker",
      "React",
      "Express",
      "Node.js",
      "CI/CD",
      "Render",
      "NeonDB",
    ],
    github: "https://github.com/Ein-shen/Pikol",
    live: "https://pikol-league-ph.onrender.com/",
  },
  {
    title: "Stock-Trading",
    tit: "Stock-Trading — Virtual Stock Portfolio Simulator",
    description: [
      "Learn to trade without risking a peso. Look up live stock prices, buy and sell virtually, and watch your portfolio grow.",
      "Built the full-stack app with Python, Flask, and SQLite, using Jinja templates for the interface.",
      "Developed simulated buy and sell transactions with real-time price lookups and cash balance tracking.",
      "Created transaction history and database operations to keep every portfolio action recorded and consistent.",
    ],
    image: "/fi.png",
    tags: [
      "Python",
      "Flask",
      "SQLite",
      "Jinja",
      "HTML",
      "CSS",
      "Git",
    ],
    github: "https://github.com/Ein-shen/Stock-Trading",
  },
];

// Individual project card
const ProjectCard = ({ project, idx }) => {
  const [showDescription, setShowDescription] = useState(false);
  const [showAllTech, setShowAllTech] = useState(false);

  const visibleTags = showAllTech
    ? project.tags
    : project.tags.slice(0, 8);

  const remainingTags = project.tags.length - 8;

  return (
    <article
      className="group flex h-full animate-fade-in flex-col overflow-hidden rounded-md border-[0.5px] border-border transition-opacity duration-300 hover:opacity-90 [animation-fill-mode:backwards]"
      style={{ animationDelay: `${(idx + 1) * 100}ms` }}
    >
      {/* macOS-style title bar */}
      <div className="theme-card-elevated flex items-center gap-2 border-b border-border px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-500" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
        </div>

        <span className="theme-muted ml-2 truncate font-mono text-base text-muted-foreground">
          {project.title}
        </span>
      </div>

      {/* Project image */}
      <div className="p-4 pb-0">
        <div className="theme-card-elevated relative aspect-video overflow-hidden">
          <img
            src={project.image}
            alt={`${project.tit} screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />

          {/* GitHub overlay */}
          <div className="theme-overlay pointer-events-none absolute inset-0 flex items-center justify-center gap-3 opacity-0 transition-opacity duration-300 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="theme-tag rounded-full p-3 transition-all hover:opacity-80"
            >
              <FaGithub className="theme-text h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Project details */}
      <div className="flex flex-1 flex-col gap-3 p-6">

        {/* Project subtitle */}
        <h3 className="theme-text text-sm font-medium leading-relaxed">
          {project.tit}
        </h3>

        {/* Description */}
        <ul className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
          {(showDescription
            ? project.description
            : project.description.slice(0, 1)
          ).map((point, i) => (
            <li key={i} className="flex items-start gap-2">
              <span
                className="theme-text mt-0.5 shrink-0"
                aria-hidden="true"
              >
                •
              </span>

              <span className="theme-muted">
                {point}
              </span>
            </li>
          ))}
        </ul>

        {/* More / Show less */}
        {project.description.length > 1 && (
          <button
            type="button"
            onClick={() => setShowDescription(!showDescription)}
            aria-expanded={showDescription}
            className="theme-text hover:theme-text-hover ml-auto w-fit font-mono text-xs transition-colors"
          >
            {showDescription ? "Show less ↑" : "Show more ↓"}
          </button>
      )}

        {/* Technology icons */}
        <ul className="mt-auto flex flex-wrap items-center gap-2 pt-3">
          {visibleTags.map((tag) => (
            <li
              key={tag}
              title={tag}
              className="theme-muted inline-flex items-center justify-center rounded-full p-2 text-muted-foreground transition-colors hover:border-muted-foreground hover:bg-muted"
            >
              <TechIcon
                name={tag}
                className="h-4 w-4 shrink-0"
              />
            </li>
          ))}

          {/* Expand / collapse technology list */}
          {remainingTags > 0 && (
            <li>
              <button
                type="button"
                onClick={() => setShowAllTech(!showAllTech)}
                aria-expanded={showAllTech}
                aria-label={
                  showAllTech
                    ? "Show fewer technologies"
                    : `Show ${remainingTags} more technologies`
                }
                title={
                  showAllTech
                    ? "Show less"
                    : "Show all technologies"
                }
                className="theme-muted inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-border px-2 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:theme-text-hover"
              >
                {showAllTech ? "−" : `+${remainingTags}`}
              </button>
            </li>
          )}
        </ul>

        {/* Deployment and GitHub links */}
        <div className="flex items-center justify-start gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live ${project.title} project`}
              className="group/live inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-xs transition-colors hover:bg-muted"
            >
              Deployment

              <span
                aria-hidden="true"
                className="inline-block text-[15px] transition-transform group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5"
              >
                ↗
              </span>
            </a>
          )}

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="group/gh inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-xs transition-colors hover:bg-muted"
          >
            GitHub

            <span
              aria-hidden="true"
              className="inline-block text-[15px] transition-transform group-hover/gh:-translate-y-0.5 group-hover/gh:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </div>
    </article>
  );
};

// Main Projects section
export const Projects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 overflow-hidden py-2"
    >
      <div className="container relative z-10 mx-auto animate-fade-in px-6 py-10 md:px-12">
        <div className="mx-auto max-w-[800px]">

          {/* Section header */}
          <div className="mb-16 flex items-center justify-between">
            <h2
              id="projects-heading"
              className="theme-text pt-1 font-mono text-xl font-medium tracking-tight"
            >
              Projects
            </h2>

            <Link
              to="/view_projects"
              className="theme-muted hover:theme-text-hover flex h-11 items-center gap-1 rounded-lg font-mono text-sm text-muted-foreground"
            >
              view all
              <span className="text-[10px]" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          {/* Project grid */}
          <div className="grid items-stretch gap-8 lg:grid-cols-2">
            {projects.map((project, idx) => (
              <ProjectCard
                key={project.title}
                project={project}
                idx={idx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
