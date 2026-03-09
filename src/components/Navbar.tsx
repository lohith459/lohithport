import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const navItems = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const desktopLinkClass =
  "relative text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground after:content-[''] after:absolute after:left-1/2 after:-bottom-1 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-gradient-to-r after:from-secondary after:to-primary after:transition-all after:duration-300 hover:after:w-full";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 pt-3 sm:pt-4">
        <div className="relative h-14 sm:h-16 rounded-xl sm:rounded-2xl border border-border/60 bg-background/70 backdrop-blur-xl shadow-[0_14px_36px_hsl(250_30%_3%_/_0.55)]">
          <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-secondary/10 via-transparent to-primary/12 pointer-events-none" />

          <div className="relative h-full px-4 sm:px-5 lg:px-6 flex items-center justify-between">
            <a href="#" className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
              <span className="text-gradient text-gradient-animate">PL</span>
            </a>

            <div className="hidden lg:flex items-center gap-7 xl:gap-9">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} className={desktopLinkClass}>
                  {item.label}
                </a>
              ))}

              <Button variant="hero" size="sm" className="rounded-full px-5 border border-primary/45" asChild>
                <a href="/resume.pdf" download>
                  <Download size={14} />
                  Download Resume
                </a>
              </Button>
            </div>

            <button
              onClick={() => setOpen((prev) => !prev)}
              className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 inline-flex items-center justify-center rounded-lg sm:rounded-xl border border-border/60 bg-background/55 text-foreground hover:border-secondary/60 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden mt-3 rounded-xl sm:rounded-2xl border border-border/60 bg-background/80 backdrop-blur-xl shadow-[0_12px_30px_hsl(250_30%_3%_/_0.45)] p-4">
            <div className="space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground hover:bg-background/50 hover:pl-4"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <Button variant="hero" size="sm" className="w-full rounded-full border border-primary/45 mt-3" asChild>
              <a href="/resume.pdf" download>
                <Download size={14} />
                Download Resume
              </a>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
