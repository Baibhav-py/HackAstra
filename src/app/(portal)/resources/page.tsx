"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, Search } from "lucide-react";

type Resource = {
  title: string;
  description: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  type: "Documentation" | "Tutorial" | "Video" | "Tool";
  href: string;
};

type Idea = {
  title: string;
  category: string;
  problem: string;
  solution: string;
  features: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  technologies?: string[];
};

const resourceCategories = [
  "All",
  "VibeCoding and AI tools",
  "Programming fundamentals",
  "Web development",
  "UI/UX design and prototyping",
  "Git and GitHub",
  "APIs and integrations",
  "AI and automation",
  "Debugging and testing",
];

const ideaCategories = [
  "All",
  "Education",
  "Environment",
  "Healthcare",
  "Accessibility",
  "Productivity",
  "Community",
  "AI and Automation",
];

const resources: Resource[] = [
  {
    title: "GitHub Copilot Documentation",
    description: "Learn how to use AI-assisted coding suggestions inside your editor.",
    category: "VibeCoding and AI tools",
    level: "Beginner",
    type: "Documentation",
    href: "https://docs.github.com/en/copilot",
  },
  {
    title: "Cursor Documentation",
    description: "Editor features, AI chat, and codebase-aware workflows.",
    category: "VibeCoding and AI tools",
    level: "Intermediate",
    type: "Documentation",
    href: "https://docs.cursor.com/",
  },
  {
    title: "v0 by Vercel",
    description: "Generate and iterate on web interfaces with AI.",
    category: "VibeCoding and AI tools",
    level: "Beginner",
    type: "Tool",
    href: "https://v0.dev",
  },
  {
    title: "freeCodeCamp",
    description: "Free, project-based lessons for web development and programming.",
    category: "Programming fundamentals",
    level: "Beginner",
    type: "Tutorial",
    href: "https://www.freecodecamp.org/",
  },
  {
    title: "MDN JavaScript Guide",
    description: "Core JavaScript concepts, syntax, and language reference.",
    category: "Programming fundamentals",
    level: "Beginner",
    type: "Documentation",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
  },
  {
    title: "Python Tutorial",
    description: "Official introduction to Python for new programmers.",
    category: "Programming fundamentals",
    level: "Beginner",
    type: "Documentation",
    href: "https://docs.python.org/3/tutorial/",
  },
  {
    title: "CS50",
    description: "A broad introduction to computer science and programming.",
    category: "Programming fundamentals",
    level: "Intermediate",
    type: "Tutorial",
    href: "https://cs50.harvard.edu/x/",
  },
  {
    title: "MDN Web Docs",
    description: "Reference documentation for HTML, CSS, JavaScript, and web APIs.",
    category: "Web development",
    level: "Beginner",
    type: "Documentation",
    href: "https://developer.mozilla.org/",
  },
  {
    title: "React Documentation",
    description: "Learn React components, state, effects, and modern patterns.",
    category: "Web development",
    level: "Intermediate",
    type: "Documentation",
    href: "https://react.dev/",
  },
  {
    title: "Next.js Documentation",
    description: "Routing, rendering, data fetching, and deployment for Next.js.",
    category: "Web development",
    level: "Intermediate",
    type: "Documentation",
    href: "https://nextjs.org/docs",
  },
  {
    title: "Tailwind CSS Documentation",
    description: "Utility-first CSS classes and responsive design patterns.",
    category: "Web development",
    level: "Beginner",
    type: "Documentation",
    href: "https://tailwindcss.com/docs",
  },
  {
    title: "Figma",
    description: "Design and prototype interfaces collaboratively.",
    category: "UI/UX design and prototyping",
    level: "Beginner",
    type: "Tool",
    href: "https://www.figma.com/",
  },
  {
    title: "Material Design 3",
    description: "Design system guidance for components, color, and accessibility.",
    category: "UI/UX design and prototyping",
    level: "Intermediate",
    type: "Documentation",
    href: "https://m3.material.io/",
  },
  {
    title: "WCAG Guidelines",
    description: "Web accessibility standards and success criteria.",
    category: "UI/UX design and prototyping",
    level: "Intermediate",
    type: "Documentation",
    href: "https://www.w3.org/WAI/standards-guidelines/wcag/",
  },
  {
    title: "Git Documentation",
    description: "Official reference for Git commands and workflows.",
    category: "Git and GitHub",
    level: "Beginner",
    type: "Documentation",
    href: "https://git-scm.com/doc",
  },
  {
    title: "GitHub Docs",
    description: "Repositories, pull requests, issues, and collaboration workflows.",
    category: "Git and GitHub",
    level: "Beginner",
    type: "Documentation",
    href: "https://docs.github.com/",
  },
  {
    title: "Pro Git Book",
    description: "Comprehensive free book covering Git fundamentals and advanced use.",
    category: "Git and GitHub",
    level: "Intermediate",
    type: "Tutorial",
    href: "https://git-scm.com/book/en/v2",
  },
  {
    title: "Fetch API",
    description: "Make HTTP requests from the browser using JavaScript.",
    category: "APIs and integrations",
    level: "Intermediate",
    type: "Documentation",
    href: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
  },
  {
    title: "Postman Learning Center",
    description: "Learn to test, document, and work with APIs.",
    category: "APIs and integrations",
    level: "Beginner",
    type: "Tutorial",
    href: "https://learning.postman.com/",
  },
  {
    title: "OpenAI API Documentation",
    description: "Reference for building applications with OpenAI models.",
    category: "APIs and integrations",
    level: "Advanced",
    type: "Documentation",
    href: "https://platform.openai.com/docs",
  },
  {
    title: "Hugging Face",
    description: "Models, datasets, and tools for machine learning applications.",
    category: "AI and automation",
    level: "Intermediate",
    type: "Tool",
    href: "https://huggingface.co/",
  },
  {
    title: "LangChain Documentation",
    description: "Build applications powered by language models and tools.",
    category: "AI and automation",
    level: "Advanced",
    type: "Documentation",
    href: "https://python.langchain.com/docs/",
  },
  {
    title: "Chrome DevTools",
    description: "Debug, profile, and inspect web applications in the browser.",
    category: "Debugging and testing",
    level: "Beginner",
    type: "Documentation",
    href: "https://developer.chrome.com/docs/devtools/",
  },
  {
    title: "Jest Documentation",
    description: "Unit testing for JavaScript and TypeScript projects.",
    category: "Debugging and testing",
    level: "Intermediate",
    type: "Documentation",
    href: "https://jestjs.io/docs/getting-started",
  },
  {
    title: "Playwright",
    description: "End-to-end testing for modern web applications.",
    category: "Debugging and testing",
    level: "Advanced",
    type: "Documentation",
    href: "https://playwright.dev/",
  },
];

const ideas: Idea[] = [
  {
    title: "Study Buddy",
    category: "Education",
    problem: "Students struggle to organize study schedules and track progress.",
    solution: "A simple app that creates study plans and reminders.",
    features: ["Daily study schedule", "Progress tracking", "Reminder notifications"],
    difficulty: "Beginner",
    technologies: ["React", "LocalStorage"],
  },
  {
    title: "EcoTrack",
    category: "Environment",
    problem: "People rarely track everyday environmental impact.",
    solution: "An app that logs habits and suggests greener choices.",
    features: ["Habit logging", "Impact estimates", "Weekly summary"],
    difficulty: "Intermediate",
    technologies: ["Next.js", "Charts"],
  },
  {
    title: "MediReminder",
    category: "Healthcare",
    problem: "Patients forget medication schedules.",
    solution: "A reminder tool with dosage and timing support.",
    features: ["Medication reminders", "Schedule view", "Family sharing"],
    difficulty: "Beginner",
    technologies: ["React", "Notifications"],
  },
  {
    title: "Accessible Reader",
    category: "Accessibility",
    problem: "Some users find standard web content hard to read.",
    solution: "A reader that adjusts text size, spacing, and contrast.",
    features: ["Font size controls", "High contrast mode", "Text-to-speech"],
    difficulty: "Intermediate",
    technologies: ["Web Speech API", "CSS"],
  },
  {
    title: "TaskFlow",
    category: "Productivity",
    problem: "Teams lose track of small tasks and deadlines.",
    solution: "A lightweight task board with priorities and due dates.",
    features: ["Task cards", "Due dates", "Priority labels"],
    difficulty: "Beginner",
    technologies: ["React", "LocalStorage"],
  },
  {
    title: "Community Noticeboard",
    category: "Community",
    problem: "Local announcements are scattered across channels.",
    solution: "A shared noticeboard for community updates.",
    features: ["Post announcements", "Category filters", "Search"],
    difficulty: "Intermediate",
    technologies: ["Next.js", "Database"],
  },
  {
    title: "AI Study Assistant",
    category: "AI and Automation",
    problem: "Students need quick explanations of difficult topics.",
    solution: "A chat assistant that summarizes notes and answers questions.",
    features: ["Note summarization", "Q&A", "Quiz generation"],
    difficulty: "Advanced",
    technologies: ["OpenAI API", "React"],
  },
];

const checklistGroups = [
  {
    id: "before-building",
    title: "Before Building",
    items: [
      "Identify the problem.",
      "Define target users.",
      "Describe the proposed solution.",
      "Select essential MVP features.",
      "Plan the development approach.",
      "Divide responsibilities for teams, if applicable.",
    ],
  },
  {
    id: "before-submission",
    title: "Before Project Submission",
    items: [
      "Prepare project title and description.",
      "Document the problem statement.",
      "Explain the proposed solution.",
      "Prepare the prototype.",
      "List key features.",
      "Document technologies and tools used.",
      "Record team contributions, where applicable.",
      "Acknowledge AI assistance and external assets appropriately.",
      "Prepare the project demonstration.",
    ],
  },
  {
    id: "before-presenting",
    title: "Before Presenting to Judges",
    items: [
      "Test the project.",
      "Check that the demonstration works.",
      "Prepare a concise presentation.",
      "Explain the problem and solution.",
      "Demonstrate working features.",
      "Explain limitations.",
      "Discuss possible future improvements.",
    ],
  },
];

const STORAGE_KEY = "hackastra-resource-hub-checklists";

export default function ResourceHubPage() {
  const [activeTab, setActiveTab] = useState<"resources" | "ideas" | "checklists">("resources");
  const [resourceCategory, setResourceCategory] = useState("All");
  const [resourceQuery, setResourceQuery] = useState("");
  const [ideaCategory, setIdeaCategory] = useState("All");
  const [ideaQuery, setIdeaQuery] = useState("");
  const [checklists, setChecklists] = useState<Record<string, boolean[]>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setChecklists(JSON.parse(raw));
      }
    } catch {
      // Ignore malformed local data.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checklists));
    } catch {
      // Ignore storage errors.
    }
  }, [checklists, loaded]);

  const filteredResources = useMemo(() => {
    const q = resourceQuery.trim().toLowerCase();
    return resources.filter((resource) => {
      const categoryMatch = resourceCategory === "All" || resource.category === resourceCategory;
      const searchMatch =
        q === "" ||
        resource.title.toLowerCase().includes(q) ||
        resource.description.toLowerCase().includes(q) ||
        resource.category.toLowerCase().includes(q);
      return categoryMatch && searchMatch;
    });
  }, [resourceCategory, resourceQuery]);

  const filteredIdeas = useMemo(() => {
    const q = ideaQuery.trim().toLowerCase();
    return ideas.filter((idea) => {
      const categoryMatch = ideaCategory === "All" || idea.category === ideaCategory;
      const searchMatch =
        q === "" ||
        idea.title.toLowerCase().includes(q) ||
        idea.problem.toLowerCase().includes(q) ||
        idea.solution.toLowerCase().includes(q) ||
        idea.category.toLowerCase().includes(q);
      return categoryMatch && searchMatch;
    });
  }, [ideaCategory, ideaQuery]);

  const toggleItem = (groupId: string, index: number, total: number) => {
    setChecklists((prev) => {
      const current = prev[groupId] ?? Array.from({ length: total }, () => false);
      const next = [...current];
      next[index] = !next[index];
      return { ...prev, [groupId]: next };
    });
  };

  const resetChecklists = () => {
    setChecklists({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  const tabButtonClass = (tab: "resources" | "ideas" | "checklists") =>
    `border px-4 py-2 text-xs tracking-[0.12em] transition-colors rounded-[7px] ${
      activeTab === tab
        ? "border-[#ff3033] bg-[#ff3033] text-white"
        : "border-[#dcdcdf] bg-transparent text-[#0a0a0b] hover:border-[#ff3033]"
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-[#ffffff] text-[#0a0a0b] antialiased">
      <section className="section-pad bg-[#ffffff]">
        <div className="shell">
          <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#52525b]">RESOURCE HUB</p>
          <h1 className="mt-4 font-heading text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.97] tracking-tight text-[#0a0a0b]">
            YOUR NEXT BIG IDEA STARTS HERE.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52525b] md:text-lg">
            Explore curated tools, project ideas, and practical checklists to help you plan, build, and present your HACKASTRA project.
          </p>
        </div>
      </section>

      <section className="bg-[#ffffff]">
        <div className="shell py-8">
          <div role="tablist" aria-label="Resource Hub sections" className="flex flex-wrap gap-3">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "resources"}
              aria-controls="resources-panel"
              id="resources-tab"
              onClick={() => setActiveTab("resources")}
              className={tabButtonClass("resources")}
            >
              Resources
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "ideas"}
              aria-controls="ideas-panel"
              id="ideas-tab"
              onClick={() => setActiveTab("ideas")}
              className={tabButtonClass("ideas")}
            >
              Project Ideas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "checklists"}
              aria-controls="checklists-panel"
              id="checklists-tab"
              onClick={() => setActiveTab("checklists")}
              className={tabButtonClass("checklists")}
            >
              Checklists
            </button>
          </div>
        </div>
      </section>

      {activeTab === "resources" && (
        <section id="resources-panel" role="tabpanel" aria-labelledby="resources-tab" className="section-pad bg-[#ffffff]">
          <div className="shell">
            <div className="section-heading">
              <div>
                <h2 className="font-heading text-[#0a0a0b]">Resources</h2>
              </div>
              <p>Curated learning materials, tools, and references for your project.</p>
            </div>

            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full md:max-w-sm">
                <label htmlFor="resource-search" className="sr-only">
                  Search resources
                </label>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717a]" aria-hidden="true" />
                <input
                  id="resource-search"
                  type="search"
                  value={resourceQuery}
                  onChange={(event) => setResourceQuery(event.target.value)}
                  placeholder="Search resources"
                  className="w-full border border-[#dcdcdf] bg-[#f7f7f8] py-3 pl-10 pr-4 text-sm text-[#0a0a0b] outline-none focus:border-[#ff3033]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {resourceCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setResourceCategory(category)}
                    aria-pressed={resourceCategory === category}
                    className={`border px-3 py-2 text-[11px] tracking-[0.08em] transition-colors rounded-[7px] ${
                      resourceCategory === category
                        ? "border-[#ff3033] bg-[#ff3033] text-white"
                        : "border-[#dcdcdf] bg-transparent text-[#0a0a0b] hover:border-[#ff3033]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredResources.map((resource) => (
                <article key={resource.title} className="flex flex-col rounded-[10px] border border-[#e5e5e7] bg-[#f7f7f8] p-5">
                  <div className="mb-3 flex flex-wrap gap-2 text-[10px] tracking-[0.12em] text-[#71717a]">
                    <span className="border border-[#dcdcdf] px-2 py-1">{resource.type}</span>
                    <span className="border border-[#dcdcdf] px-2 py-1">{resource.level}</span>
                  </div>
                  <h3 className="font-heading text-lg text-[#0a0a0b]">{resource.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#52525b]">{resource.description}</p>
                  <p className="mt-3 text-[11px] text-[#71717a]">{resource.category}</p>
                  <a
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.08em] text-[#ff3033] transition-colors hover:text-[#0a0a0b]"
                  >
                    Open resource
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>

            {filteredResources.length === 0 && (
              <p className="mt-8 text-sm text-[#52525b]">No resources match your search or filter.</p>
            )}
          </div>
        </section>
      )}

      {activeTab === "ideas" && (
        <section id="ideas-panel" role="tabpanel" aria-labelledby="ideas-tab" className="section-pad bg-[#ffffff]">
          <div className="shell">
            <div className="section-heading">
              <div>
                <h2 className="font-heading text-[#0a0a0b]">Project Ideas</h2>
              </div>
              <p>Inspiration for original solutions. These ideas are not mandatory topics.</p>
            </div>

            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full md:max-w-sm">
                <label htmlFor="idea-search" className="sr-only">
                  Search project ideas
                </label>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717a]" aria-hidden="true" />
                <input
                  id="idea-search"
                  type="search"
                  value={ideaQuery}
                  onChange={(event) => setIdeaQuery(event.target.value)}
                  placeholder="Search ideas"
                  className="w-full border border-[#dcdcdf] bg-[#f7f7f8] py-3 pl-10 pr-4 text-sm text-[#0a0a0b] outline-none focus:border-[#ff3033]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {ideaCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setIdeaCategory(category)}
                    aria-pressed={ideaCategory === category}
                    className={`border px-3 py-2 text-[11px] tracking-[0.08em] transition-colors rounded-[7px] ${
                      ideaCategory === category
                        ? "border-[#ff3033] bg-[#ff3033] text-white"
                        : "border-[#dcdcdf] bg-transparent text-[#0a0a0b] hover:border-[#ff3033]"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <p className="mb-6 text-[11px] text-[#71717a]">
              These ideas are provided for inspiration. Participants are encouraged to develop original solutions.
            </p>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredIdeas.map((idea) => (
                <article key={idea.title} className="flex flex-col rounded-[10px] border border-[#e5e5e7] bg-[#f7f7f8] p-5">
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] tracking-[0.12em] text-[#71717a]">
                    <span className="border border-[#dcdcdf] px-2 py-1">{idea.category}</span>
                    <span className="border border-[#dcdcdf] px-2 py-1">{idea.difficulty}</span>
                  </div>
                  <h3 className="font-heading text-lg text-[#0a0a0b]">{idea.title}</h3>
                  <p className="mt-2 text-sm text-[#52525b]">
                    <span className="font-medium text-[#0a0a0b]">Problem: </span>
                    {idea.problem}
                  </p>
                  <p className="mt-2 text-sm text-[#52525b]">
                    <span className="font-medium text-[#0a0a0b]">Solution: </span>
                    {idea.solution}
                  </p>
                  <ul className="mt-3 space-y-1 text-sm text-[#52525b]">
                    {idea.features.map((feature) => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                  {idea.technologies && idea.technologies.length > 0 && (
                    <p className="mt-3 text-[11px] text-[#71717a]">
                      Suggested technologies: {idea.technologies.join(", ")}
                    </p>
                  )}
                </article>
              ))}
            </div>

            {filteredIdeas.length === 0 && (
              <p className="mt-8 text-sm text-[#52525b]">No ideas match your search or filter.</p>
            )}
          </div>
        </section>
      )}

      {activeTab === "checklists" && (
        <section id="checklists-panel" role="tabpanel" aria-labelledby="checklists-tab" className="section-pad bg-[#ffffff]">
          <div className="shell">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-heading text-[#0a0a0b]">Submission Checklists</h2>
                <p className="mt-2 max-w-2xl text-sm text-[#52525b]">
                  Preparation recommendations only, not official competition submission rules. Progress is stored in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={resetChecklists}
                className="inline-flex items-center gap-2 border border-[#dcdcdf] bg-transparent px-4 py-2 text-xs tracking-[0.08em] text-[#0a0a0b] transition-colors hover:border-[#ff3033] rounded-[7px]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset all
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {checklistGroups.map((group) => {
                const values = checklists[group.id] ?? Array.from({ length: group.items.length }, () => false);
                const done = values.filter(Boolean).length;
                const percent = group.items.length === 0 ? 0 : Math.round((done / group.items.length) * 100);

                return (
                  <div key={group.id} className="rounded-[12px] border border-[#e5e5e7] bg-[#f7f7f8] p-6">
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <h3 className="font-heading text-lg text-[#0a0a0b]">{group.title}</h3>
                      <span className="font-mono-tech text-[11px] text-[#71717a]">
                        {done}/{group.items.length}
                      </span>
                    </div>

                    <div className="mb-5 h-2 w-full bg-[#e5e5e7]">
                      <div className="h-2 bg-[#ff3033] transition-all" style={{ width: `${percent}%` }} />
                    </div>

                    <ul className="space-y-3">
                      {group.items.map((item, index) => {
                        const checked = Boolean(values[index]);
                        return (
                          <li key={item}>
                            <label className="flex cursor-pointer items-start gap-3 text-sm text-[#52525b]">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleItem(group.id, index, group.items.length)}
                                className="mt-1 h-4 w-4 shrink-0 accent-[#ff3033]"
                              />
                              <span className={checked ? "text-[#0a0a0b] line-through" : ""}>{item}</span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="section-pad bg-[#ffffff]">
        <div className="shell">
          <h2 className="font-heading text-[clamp(2rem,5vw,4rem)] leading-[0.95] tracking-tight text-[#0a0a0b]">
            Build something real.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#52525b]">
            Use these resources as a starting point, then turn your own idea into a working project.
          </p>
        </div>
      </section>
    </div>
  );
}
