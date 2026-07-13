
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { TechIcon } from "../layout/Techicon";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const projects = [
  {
    title: "Lazeu",
    tit: "Lazeu — Collaborative Learning & AI-Powered Study Platform",
    description: [
      "Developed a full-stack collaborative study platform featuring flashcards, interactive quizzes, study session tracking, and task management.",
      "Implemented social learning features including user profiles, friend requests, shared study decks, and real-time messaging.",
      "Integrated Google's Gemini AI to provide an AI-powered study assistant.",
      "Built the application using React, Supabase, and Tailwind CSS.",
    ],
    image: "/green.png",
    tags: ["React", "Supabase", "Tailwind CSS", "HTML", "Vite", "Netlify", "Docker", "CI/CD", "Git"],
    github: "https://github.com/Ein-shen/CS50-Laze",
    live: "https://lazeu.netlify.app/",
  },
  {
    title: "ExpenseKontrol",
    tit: "ExpenseKontrol — Personal Finance Management System",
    description: [
      "Developed a full-stack personal finance platform for managing income, expenses, accounts, scheduled payments, and transactions.",
      "Implemented financial dashboards with summary cards, category-based charts, and spending analytics.",
      "Integrated Firebase Authentication with an Express REST API for authenticated access.",
      "Designed PostgreSQL database integration to manage and persist financial records.",
    ],
    image: "/o.png",
    tags: ["HTML", "Tailwind CSS", "PostgreSQL", "React", "Vite", "Express", "Docker", "Render", "NeonDB", "CI/CD", "Git", "NodeJS", "Firebase"],
    github: "https://github.com/Ein-shen/Finance_tracker",
    live: "https://expensekontrol.onrender.com/",
  },
  {
    title: "Pikol League",
    tit: "Pikol League — Tournament Management System",
    description: [
      "Developed a tournament management system supporting Open Play, Single Elimination, and multiple bracket formats.",
      "Implemented tournament creation, player matching, tournament dashboards, and bracket management workflows.",
      "Designed REST API endpoints and authentication middleware to support tournament operations.",
      "Integrated PostgreSQL for persistent storage and relational data management.",
    ],
    image: "/pik.png",
    tags: ["PostgreSQL", "Git", "HTML", "CSS", "Docker", "React", "Express", "Node.js", "CI/CD", "Render", "NeonDB"],
    github: "https://github.com/Ein-shen/Pikol",
    live: "https://pikol-league-ph.onrender.com/",
  },
  {
    title: "Stock-Trading",
    tit: "Stock-Trading — Virtual Stock Portfolio Simulator",
    description: [
      "Built a full-stack stock market simulation application using Python, Flask, and SQLite.",
      "Implemented virtual portfolio management and real-time stock price lookups.",
      "Developed simulated buying and selling transactions with cash balance tracking.",
      "Created transaction history and database operations to manage portfolio activities.",
    ],
    image: "/fi.png",
    tags: ["Python", "Flask", "SQLite", "Jinja", "HTML", "CSS", "Git"],
    github: "https://github.com/Ein-shen/Stock-Trading",
  },
  {
    title: "Weather Web App",
    tit: "Weather Web App — City Weather Forecast Application",
    description: [
      "Developed a web application that allows users to search for a city and view its current weather.",
      "Integrated the OpenWeatherMap API to retrieve weather information.",
      "Built the application using Python, Django, and Tailwind CSS.",
    ],
    image: "/weather.png",
    tags: ["HTML", "Python", "Django", "Tailwind CSS", "SQLite", "Git"],
    github: "https://github.com/Ein-shen/weather-webApp",
  },
  {
    title: "Cargo",
    tit: "Cargo — Peer-to-Peer Car Rental Mobile Application",
    description: [
      "Worked on a full-stack peer-to-peer car rental mobile application using Flutter, Dart, PHP, and MySQL.",
      "Performed QA testing on core features including user authentication, vehicle listings, search, and booking/reservation.",
      "Identified and reported bugs, reproduced issues with developers, and verified fixes before project submission.",
    ],
    image: "/cargo1.png",
    tags: ["Dart", "Flutter", "MySQL", "PHP", "Firewall", "Git"],
    github: "https://github.com/Syloms/Cargo",
  },
  {
    title: "Past Life Generator",
    tit: "Past Life Generator — Personalized Python Quiz Game",
    description: [
      "Built a quiz-based Python game that generates a personalized past-life story based on user input.",
      "Implemented interactive questions and personalized story generation.",
    ],
    image: "/past.png",
    tags: ["Python", "Git"],
    github: "https://github.com/Ein-shen/CS50-python-past-life-generator",
  },
  {
    title: "Professor",
    tit: "Professor — Random Math Practice Game",
    description: [
      "Built a random math game that generates mathematical problems for users to solve.",
      "Created an interactive question-and-answer experience where users enter answers to test their math skills.",
    ],
    image: "",
    tags: ["Python", "Git"],
    github: "https://github.com/Ein-shen/CS50-python-past-life-generator",
  },
  {
    title: "Emier",
    tit: "Emier — To-Do List and Task Reminder Web Application",
    description: [
      "Built a to-do list web application for organizing tasks and tracking things that need to be accomplished.",
      "Included task reminder functionality to help users keep track of their responsibilities.",
    ],
    image: "",
    tags: [
      "TypeScript",
      "Git",
      "PostgreSQL",
      "HTML",
      "Express",
      "Render",
      "NeonDB",
      "Vite",
      "Firebase",
      "Tailwind CSS",
      "Docker",
    ],
    github: "https://github.com/Ein-shen/To_do_list",
  },
];

// Individual project card
const ProjectCard = ({ project, idx }) => {
  const [showDescription, setShowDescription] = useState(false);
  const [showAllTech, setShowAllTech] = useState(false);

  const visibleTags = showAllTech
    ? project.tags
    : project.tags.slice(0, 8);

  const remainingTags = Math.max(project.tags.length - 8, 0);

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
        <h3 className="theme-text text-sm font-medium leading-relaxed">
          {project.tit}
        </h3>

        {/* Description bullets */}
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
              <span className="theme-muted">{point}</span>
            </li>
          ))}
        </ul>

        {/* Show more / Show less */}
        {project.description.length > 1 && (
          <button
            type="button"
            onClick={() => setShowDescription((prev) => !prev)}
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
              <TechIcon name={tag} className="h-4 w-4 shrink-0" />
            </li>
          ))}

          {remainingTags > 0 && (
            <li>
              <button
                type="button"
                onClick={() => setShowAllTech((prev) => !prev)}
                aria-expanded={showAllTech}
                aria-label={
                  showAllTech
                    ? "Show fewer technologies"
                    : `Show ${remainingTags} more technologies`
                }
                title={showAllTech ? "Show less" : "Show all technologies"}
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

// Main View Projects page
export const View_projects = () => {
  const navigate = useNavigate();

  return (
    <div className="container relative z-10 mx-auto px-6 md:px-12 py-10 pt-28">
      <div className="mx-auto max-w-[800px]">

        {/* Header - matching Certificates page */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center mb-12 animate-fade-in animation-delay-100">
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="p-2 -m-2 rounded-full hover:opacity-60 transition-opacity"
          >
            <ArrowLeft size={24} />
          </button>

          <h1 className="font-mono text-xl lg:text-lg font-medium tracking-tight text-center">
            All Projects
          </h1>

          <div className="w-6" />
        </div>

        {/* One project per row */}
        <div className="grid grid-cols-1 items-stretch gap-8">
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
  );
};
