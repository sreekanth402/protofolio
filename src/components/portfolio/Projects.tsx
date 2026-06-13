import { useState } from "react";
import { Github, ExternalLink, ShieldCheck, Briefcase, FileSearch, ShoppingCart, User } from "lucide-react";
import { Reveal, SectionHeader } from "./Section";

type Project = {
  title: string;
  description: string;
  tech: string[];
  category: "Backend" | "AI" | "Frontend";
  icon: typeof ShieldCheck;
  github?: string;
};

const projects: Project[] = [
  {
    title: "Spring Boot CRUD with JWT Auth",
    description: "Secure backend with user registration, login, JWT authentication, role-based authorization, and complete CRUD using Spring Boot and MySQL.",
    tech: ["Java", "Spring Boot", "JWT", "REST API", "MySQL"],
    category: "Backend",
    icon: ShieldCheck,
    github: "https://github.com/sreekanth402",
  },
  {
    title: "Job Application Tracker · AI Suggestions",
    description: "AI-powered platform that tracks job applications, analyzes career progress, and provides intelligent recommendations to improve outcomes.",
    tech: ["Java", "Spring Boot", "AI Integration", "SQL"],
    category: "AI",
    icon: Briefcase,
    github: "https://github.com/sreekanth402",
  },
  {
    title: "AI-Powered Resume Screener",
    description: "LLM-based system that analyzes resumes, extracts skills, evaluates candidate profiles, and ranks applicants intelligently.",
    tech: ["Java", "AI", "LLMs", "Spring Boot"],
    category: "AI",
    icon: FileSearch,
    github: "https://github.com/sreekanth402",
  },
  {
    title: "E-Commerce Product Landing Page",
    description: "Modern responsive frontend website with product showcases, interactive UI components, animations, and mobile optimization.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Frontend",
    icon: ShoppingCart,
    github: "https://github.com/sreekanth402",
  },
  {
    title: "Personal Portfolio Website",
    description: "Professional portfolio website showcasing projects, achievements, skills, certifications, and technical expertise.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Frontend",
    icon: User,
    github: "https://github.com/sreekanth402",
  },
];

const filters = ["All", "Backend", "AI", "Frontend"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader tag="PROJECT_ARCHIVE" title={<>Selected <span className="text-gradient">missions</span></>} subtitle="Production-ready builds across backend, AI, and modern web." />

        <div className="flex flex-wrap gap-2 mb-8">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all ${
                filter === f
                  ? "neon-border text-foreground"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <article className="group relative glass-strong rounded-2xl p-6 h-full overflow-hidden hover:-translate-y-2 transition-all duration-300">
                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 group-hover:opacity-60 transition-opacity"
                     style={{background:"radial-gradient(circle, var(--neon-blue), transparent 70%)"}} />

                <div className="flex items-start justify-between mb-4 relative">
                  <div className="h-11 w-11 rounded-xl flex items-center justify-center"
                       style={{background:"color-mix(in oklab, var(--neon-cyan) 18%, transparent)", color:"var(--neon-cyan)"}}>
                    <p.icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground">{String(i+1).padStart(2,"0")} / {String(projects.length).padStart(2,"0")}</span>
                </div>

                <h3 className="font-display font-bold text-lg leading-tight mb-2 relative">{p.title}</h3>
                <p className="text-sm text-muted-foreground relative">{p.description}</p>

                <div className="flex flex-wrap gap-1.5 mt-4 relative">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-1 rounded-md bg-muted text-muted-foreground">{t}</span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-3 relative">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium hover:text-[var(--neon-cyan)] transition-colors">
                      <Github className="h-3.5 w-3.5" /> Code
                    </a>
                  )}
                  <a href="#contact" className="inline-flex items-center gap-1.5 text-xs font-medium hover:text-[var(--neon-cyan)] transition-colors">
                    <ExternalLink className="h-3.5 w-3.5" /> Details
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
