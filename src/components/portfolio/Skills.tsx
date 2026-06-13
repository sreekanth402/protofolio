import { Code2, Layout, Server, Database, Brain, Map, Wrench } from "lucide-react";
import { Reveal, SectionHeader } from "./Section";

type Skill = { name: string; level: number };
type Category = { icon: typeof Code2; title: string; skills: Skill[] };

const categories: Category[] = [
  { icon: Code2, title: "Programming Languages", skills: [
    { name: "Java", level: 92 }, { name: "JavaScript", level: 82 }, { name: "SQL", level: 85 },
  ]},
  { icon: Layout, title: "Frontend", skills: [
    { name: "HTML5", level: 90 }, { name: "CSS3", level: 85 }, { name: "JavaScript", level: 82 }, { name: "Responsive Web Design", level: 88 },
  ]},
  { icon: Server, title: "Backend", skills: [
    { name: "Spring Boot", level: 88 }, { name: "REST APIs", level: 90 }, { name: "JWT Authentication", level: 85 }, { name: "Microservices Basics", level: 75 },
  ]},
  { icon: Database, title: "Database", skills: [
    { name: "MySQL", level: 86 }, { name: "SQL", level: 88 },
  ]},
  { icon: Brain, title: "AI & Emerging Tech", skills: [
    { name: "Agentic AI", level: 82 }, { name: "Prompt Engineering", level: 88 }, { name: "LLM Applications", level: 80 }, { name: "AI Integrations", level: 84 },
  ]},
  { icon: Map, title: "GIS & Navigation", skills: [
    { name: "GIS Fundamentals", level: 80 }, { name: "Mapping Systems", level: 78 }, { name: "Route Optimization", level: 75 }, { name: "Navigation System Dev", level: 76 },
  ]},
  { icon: Wrench, title: "Tools", skills: [
    { name: "Git", level: 90 }, { name: "GitHub", level: 92 }, { name: "Maven", level: 80 }, { name: "VS Code", level: 92 }, { name: "IntelliJ IDEA", level: 88 },
  ]},
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4">
        <SectionHeader tag="SKILL_MATRIX" title={<>Stack &amp; <span className="text-gradient">capabilities</span></>} subtitle="A modular toolkit spanning backend engineering, AI, navigation, and modern web." />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {categories.map((c, i) => (
            <Reveal key={c.title} delay={i * 60}>
              <div className="glass-strong rounded-2xl p-6 h-full hover:neon-border transition-all">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-10 w-10 rounded-lg flex items-center justify-center"
                       style={{background:"color-mix(in oklab, var(--neon-blue) 22%, transparent)", color:"var(--neon-cyan)"}}>
                    <c.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-bold tracking-wide">{c.title}</h3>
                </div>
                <div className="space-y-3">
                  {c.skills.map((s) => (
                    <div key={s.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-foreground">{s.name}</span>
                        <span className="font-mono text-muted-foreground">{s.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${s.level}%`,
                            background: "linear-gradient(90deg, var(--neon-cyan), var(--neon-blue), var(--neon-purple))",
                            boxShadow: "0 0 6px var(--neon-cyan)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
