import developerPhoto from "@/assets/developer-photo.jpg";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/mxvw", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/diyorbek-foziljonov-a9654a3ba/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:foziljonovdiyorbek857@email.com", label: "Email" },
];

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Background grid effect */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px)] bg-[size:60px_60px] opacity-20" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Photo */}
        <div className="mb-8 animate-fade-in-up">
          <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-2 border-primary/40 animate-glow-pulse">
            <img
              src={developerPhoto}
              alt="Senior Dasturchi"
              width={512}
              height={512}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Name & Title */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.15s", opacity: 0 }}>
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-3">
            {"// Senior Full-Stack Developer"}
          </p>
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-primary)" }}>
            Diyorbek Foziljonov
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            2+ yillik tajriba bilan murakkab web saytlar yarataman.
            React, Node.js, va zamonaviy texnologiyalar bo'yicha ekspert.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s", opacity: 0 }}>
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-all duration-300 hover:shadow-[var(--shadow-glow)]"
              aria-label={label}
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground">
          <ArrowDown size={20} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
