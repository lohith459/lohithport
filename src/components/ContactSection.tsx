import { Button } from "./ui/button";
import { Mail, Github, Linkedin, Phone, Send } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const infoLinks = [
  {
    icon: Mail,
    label: "pillalohith45@gmail.com",
    href: "mailto:pillalohith45@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn Profile",
    href: "https://linkedin.com/in/lohith-pilla-4018ba30a",
  },
  {
    icon: Github,
    label: "GitHub Profile",
    href: "https://github.com/lohith459",
  },
];

const socialLinks = [
  { icon: Mail, href: "mailto:pillalohith45@gmail.com", label: "Email" },
  { icon: Linkedin, href: "https://linkedin.com/in/lohith-pilla-4018ba30a", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/lohith459", label: "GitHub" },
  { icon: Phone, href: "tel:+919391189053", label: "Phone" },
];

const ContactSection = () => {
  return (
    <section id="contact" className="scroll-mt-28 sm:scroll-mt-32 py-20 md:py-28 px-4 sm:px-6 border-t border-border/30">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <p className="font-mono text-secondary text-sm tracking-widest uppercase">Contact</p>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-8">
            Get In <span className="text-gradient">Touch</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          <ScrollReveal direction="left" delay={80}>
            <div className="glass-strong rounded-2xl p-5 sm:p-6 md:p-8 h-full lg:min-h-[430px] flex flex-col">
              <p className="font-mono text-secondary text-xs tracking-[0.2em] uppercase mb-4">Open For Opportunities</p>
              <p className="text-muted-foreground leading-relaxed">
                I am actively looking for Data Engineering, Backend Development and Analytics roles where I can build
                scalable systems and solve real-world data problems.
              </p>

              <div className="space-y-3 mt-6">
                {infoLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-3 rounded-xl border border-border/60 bg-background/40 px-4 py-3 text-sm text-foreground transition-colors hover:border-secondary/60 hover:bg-background/65"
                  >
                    <Icon size={16} className="text-secondary/90 group-hover:text-secondary" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={120}>
            <form className="glass-strong rounded-2xl p-5 sm:p-6 md:p-8 h-full lg:min-h-[430px] flex flex-col" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-3 flex-1">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="h-11 w-full rounded-xl border border-border/60 bg-background/40 px-4 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-[border-color,box-shadow] focus:border-secondary/70 focus:ring-2 focus:ring-secondary/20"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="h-11 w-full rounded-xl border border-border/60 bg-background/40 px-4 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-[border-color,box-shadow] focus:border-secondary/70 focus:ring-2 focus:ring-secondary/20"
                />
                <textarea
                  rows={6}
                  placeholder="Your Message"
                  className="w-full rounded-xl border border-border/60 bg-background/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-[border-color,box-shadow] focus:border-secondary/70 focus:ring-2 focus:ring-secondary/20"
                />
              </div>

              <Button variant="hero" size="lg" className="w-full mt-4">
                <Send size={16} />
                Send Message
              </Button>
            </form>
          </ScrollReveal>
        </div>

        <div className="mt-14 md:mt-16 pt-8 border-t border-border/30 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-muted-foreground text-sm font-mono">
            Copyright {new Date().getFullYear()} Pilla Lohith. Built with React and Tailwind CSS.
          </p>

          <div className="flex items-center gap-2">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="h-9 w-9 rounded-lg border border-border/70 bg-background/40 text-muted-foreground inline-flex items-center justify-center transition-colors hover:text-secondary hover:border-secondary/70"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
