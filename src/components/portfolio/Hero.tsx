import { ArrowRight, Download, Mail, Github, Linkedin, Code2, Gauge, Radar, Cpu } from "lucide-react";
import { HeroBackground } from "./HeroBackground";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      <HeroBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 w-full grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-mono tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{background:"var(--neon-cyan)"}} />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{background:"var(--neon-cyan)"}} />
            </span>
            SYSTEM ONLINE — AVAILABLE FOR OPPORTUNITIES
          </div>

          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
            K. SREEKANTH<br />
            <span className="text-gradient">REDDY</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl">
            <span className="text-foreground font-semibold">Full Stack Developer</span> · GIS &amp; Navigation Systems · Agentic AI Engineer · Java Backend
          </p>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-2xl">
            Building intelligent software, navigation systems, and AI-powered applications that solve real-world problems.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm neon-border animate-pulse-glow"
               style={{background:"linear-gradient(120deg, color-mix(in oklab, var(--neon-blue) 25%, transparent), color-mix(in oklab, var(--neon-purple) 25%, transparent))"}}>
              View Projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm glass hover:bg-accent transition-colors">
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm glass hover:bg-accent transition-colors">
              <Mail className="h-4 w-4" /> Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a href="https://github.com/sreekanth402" target="_blank" rel="noopener noreferrer" className="glass h-10 w-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform" aria-label="GitHub">
              <Github className="h-4 w-4" />
            </a>
            <a href="https://www.linkedin.com/in/k-sreekanth-reddy-6a480b288" target="_blank" rel="noopener noreferrer" className="glass h-10 w-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform" aria-label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="https://leetcode.com/u/arjunreddykummetha/" target="_blank" rel="noopener noreferrer" className="glass h-10 w-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform" aria-label="LeetCode">
              <Code2 className="h-4 w-4" />
            </a>
            <div className="h-6 w-px bg-border" />
            <span className="font-mono text-xs text-muted-foreground">DEHRADUN · IN</span>
          </div>
        </div>

        {/* Telemetry panel */}
        <div className="relative animate-fade-in [animation-delay:300ms]">
          <div className="glass-strong rounded-2xl p-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Gauge className="h-4 w-4" style={{color:"var(--neon-cyan)"}} />
                <span className="font-mono text-xs tracking-widest text-muted-foreground">TELEMETRY · LIVE</span>
              </div>
              <div className="flex gap-1">
                <div className="h-2 w-2 rounded-full" style={{background:"var(--neon-cyan)"}} />
                <div className="h-2 w-2 rounded-full bg-muted-foreground/40" />
                <div className="h-2 w-2 rounded-full bg-muted-foreground/40" />
              </div>
            </div>

            <Stat label="STACK" value="FULL-STACK" icon={<Cpu className="h-3 w-3" />} />
            <Stat label="FOCUS" value="AI · GIS · JAVA" icon={<Radar className="h-3 w-3" />} />
            <Stat label="CGPA" value="8.0 / 10" />
            <Stat label="GRAD" value="2027" />

            <div className="mt-5 space-y-3">
              <Meter label="Backend / Spring Boot" value={88} />
              <Meter label="Java" value={90} />
              <Meter label="AI Integrations" value={82} />
              <Meter label="GIS / Navigation" value={78} />
            </div>

            {/* Orbiting dot */}
            <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full opacity-40 pointer-events-none"
                 style={{ background: "radial-gradient(circle, var(--neon-blue), transparent 70%)" }} />
          </div>

          {/* Floating chips */}
          <div className="absolute -left-3 -bottom-3 glass rounded-xl px-3 py-2 font-mono text-[10px] tracking-widest animate-float">DRONE_LINK · 99.8%</div>
          <div className="absolute -right-2 -top-2 glass rounded-xl px-3 py-2 font-mono text-[10px] tracking-widest animate-float [animation-delay:1.5s]">NAV_GPS · LOCKED</div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/60 last:border-0">
      <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-muted-foreground">
        {icon} {label}
      </div>
      <div className="font-display font-bold text-sm" style={{color:"var(--neon-cyan)"}}>{value}</div>
    </div>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="font-mono text-xs" style={{color:"var(--neon-cyan)"}}>{value}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${value}%`,
            background: "linear-gradient(90deg, var(--neon-cyan), var(--neon-blue))",
            boxShadow: "0 0 8px var(--neon-cyan)",
          }}
        />
      </div>
    </div>
  );
}
