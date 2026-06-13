import { Trophy, Cpu, Layers, Brain, ServerCog } from "lucide-react";
import { Reveal, SectionHeader } from "./Section";

const items = [
  { icon: Trophy, title: "Problem Solving Enthusiast", desc: "Consistent practice with algorithmic and DSA challenges." },
  { icon: Cpu, title: "Active LeetCode Practitioner", desc: "Daily problem solving to sharpen logic and performance." },
  { icon: Layers, title: "Full Stack Development Projects", desc: "Built and shipped multiple end-to-end applications." },
  { icon: Brain, title: "AI Application Development", desc: "Crafted LLM-powered tools and intelligent agents." },
  { icon: ServerCog, title: "Backend Development Expertise", desc: "Secure REST APIs, JWT auth, and Spring Boot mastery." },
];

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader tag="ACHIEVEMENTS" title={<>Mission <span className="text-gradient">log</span></>} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 60}>
              <div className="glass-strong rounded-2xl p-6 h-full relative overflow-hidden group hover:-translate-y-1 transition-transform">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent" />
                <it.icon className="h-7 w-7 mb-3" style={{color:"var(--neon-cyan)"}} />
                <div className="font-display font-bold text-lg">{it.title}</div>
                <div className="text-sm text-muted-foreground mt-1">{it.desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
