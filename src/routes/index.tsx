import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Achievements } from "@/components/portfolio/Achievements";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Toaster } from "@/components/ui/sonner";

const DESC = "K. Sreekanth Reddy — Full Stack Developer, GIS & Navigation Systems Engineer, Agentic AI Engineer, and Java Backend Developer. Building intelligent software and AI-powered applications.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "K. Sreekanth Reddy — Full Stack · AI · GIS Engineer" },
      { name: "description", content: DESC },
      { name: "author", content: "K. Sreekanth Reddy" },
      { name: "keywords", content: "K. Sreekanth Reddy, Full Stack Developer, Java, Spring Boot, Agentic AI, GIS, Navigation Systems, Portfolio" },
      { property: "og:title", content: "K. Sreekanth Reddy — Full Stack · AI · GIS Engineer" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "K. Sreekanth Reddy — Portfolio" },
      { name: "twitter:description", content: DESC },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "K. Sreekanth Reddy",
        jobTitle: "Full Stack Developer, AI Engineer",
        email: "ksreekanthreddy333@gmail.com",
        telephone: "+91-7416433398",
        address: { "@type": "PostalAddress", addressLocality: "Dehradun", addressCountry: "IN" },
        sameAs: [
          "https://github.com/sreekanth402",
          "https://www.linkedin.com/in/k-sreekanth-reddy-6a480b288",
          "https://leetcode.com/u/arjunreddykummetha/",
        ],
        knowsAbout: ["Java", "Spring Boot", "Agentic AI", "LLMs", "GIS", "Navigation Systems", "Full Stack Development"],
      }),
    }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
