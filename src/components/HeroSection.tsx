import { Button } from "./ui/button";
import { Github, Linkedin, Mail } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-10 sm:pt-14">
      {/* Decorative orbs */}
      <div className="absolute top-24 right-1/4 w-44 h-44 rounded-full bg-primary/9 blur-[80px] animate-pulse-glow" />
      <div className="absolute bottom-36 left-1/4 w-36 h-36 rounded-full bg-secondary/9 blur-[70px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 w-full">
        <div className="max-w-3xl">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-mono text-secondary mb-6 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            Available for opportunities
          </div>

          <h1
            className="font-display font-extrabold text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[1.02] tracking-tight mb-6 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            <span className="block text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-foreground/95 hero-line-animate">
              Hi <span className="wave-emoji inline-block">👋</span>
            </span>
            <span className="block mt-2">
              I'm <span className="text-gradient text-gradient-animate">Lohith Pilla</span>
            </span>
          </h1>

          <p
            className="font-mono text-secondary text-sm md:text-base mb-4 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.55s" }}
          >
            SDE Intern | Python Developer | Data Engineer
          </p>

          <p
            className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mb-10 leading-relaxed opacity-0 animate-fade-up"
            style={{ animationDelay: "0.7s" }}
          >
            I engineer resilient backend systems, high-performance ETL pipelines, and insight-driven analytics products
            that transform complex data into measurable business impact.
          </p>

          <div
            className="flex flex-wrap gap-3 sm:gap-4 mb-8 opacity-0 animate-fade-up"
            style={{ animationDelay: "0.85s" }}
          >
            <Button variant="hero" size="lg" className="rounded-full px-6 sm:px-8 border border-primary/40 w-full sm:w-auto" asChild>
              <a href="#projects">🚀 View Projects</a>
            </Button>
            <Button variant="hero-outline" size="lg" className="rounded-full px-6 sm:px-8 border-secondary/70 hover:border-secondary w-full sm:w-auto" asChild>
              <a href="#contact">🤝 Contact Me</a>
            </Button>
          </div>

          <div
            className="flex items-center gap-5 opacity-0 animate-fade-up"
            style={{ animationDelay: "1s" }}
          >
            <a href="https://github.com/lohith459" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/lohith-pilla-4018ba30a" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="mailto:pillalohith45@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
