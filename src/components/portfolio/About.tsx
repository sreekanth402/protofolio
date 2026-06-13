import { Brain, Code, Map, Server } from "lucide-react";
import { Reveal, SectionHeader } from "./Section";

const pillars = [
  { icon: Code, title: "Full Stack Engineering", desc: "Designing end-to-end systems with clean architecture, modern frontends, and robust APIs." },
  { icon: Server, title: "Java & Spring Boot", desc: "Building scalable, secure backend services with REST, JWT, and microservices fundamentals." },
  { icon: Brain, title: "Agentic AI", desc: "Crafting LLM-powered agents, prompt pipelines, and intelligent application workflows." },
  { icon: Map, title: "GIS & Navigation", desc: "Exploring mapping systems, route optimization, and next-gen navigation platforms." },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader tag="ABOUT_ME" title={<>Engineer building <span className="text-gradient">intelligent systems</span></>} />

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10">
          <Reveal>
            <div className="glass-strong rounded-2xl p-8 relative">
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                I'm a <span className="text-foreground font-semibold">Computer Science Engineering</span> student at Bachelor of Technology (Graduation: 2027), with a strong foundation in
                <span className="text-foreground font-semibold"> Java, Spring Boot, AI, GIS, and Full Stack Development</span>.
              </p>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
                I'm passionate about <span className="text-foreground font-semibold">intelligent systems</span>, navigation technologies, software engineering,
                and emerging AI solutions — with a deep interest in building scalable enterprise applications and next-generation navigation platforms.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <Metric value="8.0" label="CGPA" />
                <Metric value="5+" label="Projects" />
                <Metric value="2027" label="Grad Year" />
              </div>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-4">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="glass rounded-2xl p-5 h-full group hover:neon-border transition-all hover:-translate-y-1">
                  <div className="h-10 w-10 rounded-lg flex items-center justify-center mb-4"
                       style={{background:"color-mix(in oklab, var(--neon-cyan) 18%, transparent)", color:"var(--neon-cyan)"}}>
                    <p.icon className="h-5 w-5" />
                  </div>
                  <div className="font-display font-bold text-base mb-1">{p.title}</div>
                  <div className="text-sm text-muted-foreground">{p.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass rounded-xl py-4">
      <div className="font-display font-black text-2xl text-gradient">{value}</div>
      <div className="text-[10px] font-mono tracking-widest text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
