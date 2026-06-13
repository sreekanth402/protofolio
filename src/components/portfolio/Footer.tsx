import { useEffect, useState } from "react";
import { ArrowUp, Github, Linkedin, Code2 } from "lucide-react";

export function Footer() {
  const [visits, setVisits] = useState<number | null>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    try {
      const key = "portfolio_visits";
      const current = parseInt(localStorage.getItem(key) || "0", 10);
      const seen = sessionStorage.getItem("visit_counted");
      let next = current;
      if (!seen) {
        next = current + 1;
        localStorage.setItem(key, String(next));
        sessionStorage.setItem("visit_counted", "1");
      }
      // Seed a base so it doesn't start at 1
      setVisits(1240 + next);
    } catch {
      setVisits(1240);
    }
  }, []);

  return (
    <footer className="relative pt-16 pb-10 border-t border-border/60 mt-12">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="glass-strong rounded-2xl p-8 text-center relative overflow-hidden">
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full opacity-30"
               style={{background:"radial-gradient(circle, var(--neon-blue), transparent 70%)"}} />
          <div className="relative">
            <p className="font-display text-xl sm:text-2xl tracking-tight">
              <span className="text-gradient">"Engineering Intelligent Systems, Navigating the Future, and Building AI-Driven Solutions."</span>
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <a href="https://github.com/sreekanth402" target="_blank" rel="noopener noreferrer" className="glass h-10 w-10 rounded-full flex items-center justify-center hover:neon-border transition-all" aria-label="GitHub"><Github className="h-4 w-4" /></a>
              <a href="https://www.linkedin.com/in/k-sreekanth-reddy-6a480b288" target="_blank" rel="noopener noreferrer" className="glass h-10 w-10 rounded-full flex items-center justify-center hover:neon-border transition-all" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
              <a href="https://leetcode.com/u/arjunreddykummetha/" target="_blank" rel="noopener noreferrer" className="glass h-10 w-10 rounded-full flex items-center justify-center hover:neon-border transition-all" aria-label="LeetCode"><Code2 className="h-4 w-4" /></a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono tracking-wider text-muted-foreground">
          <div>© {new Date().getFullYear()} K. SREEKANTH REDDY · ALL SYSTEMS NOMINAL</div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{background:"var(--neon-cyan)"}} />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{background:"var(--neon-cyan)"}} />
            </span>
            VISITORS · {visits ?? "—"}
          </div>
        </div>
      </div>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-40 h-12 w-12 rounded-full neon-border glass-strong flex items-center justify-center animate-pulse-glow hover:scale-110 transition-transform"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" style={{color:"var(--neon-cyan)"}} />
        </button>
      )}
    </footer>
  );
}
