import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    const isDark = saved ? saved === "dark" : true;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="glass relative h-10 w-10 rounded-full flex items-center justify-center transition-transform hover:scale-110"
    >
      <Sun className={`h-4 w-4 absolute transition-all ${dark ? "opacity-0 rotate-90" : "opacity-100 rotate-0"}`} style={{ color: "var(--neon-cyan)" }} />
      <Moon className={`h-4 w-4 absolute transition-all ${dark ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"}`} style={{ color: "var(--neon-cyan)" }} />
    </button>
  );
}
