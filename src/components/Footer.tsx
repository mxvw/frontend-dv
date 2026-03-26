import { Github, Linkedin, Mail, Send } from "lucide-react";

const links = [
  { icon: Github, href: "https://github.com/mxvw", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/jobs/", label: "LinkedIn" },
  { icon: Send, href: "https://t.me/mxvw_o77", label: "Telegram" },
  { icon: Mail, href: "mailto:foziljonovdiyorbek857@gmail.com", label: "Email" },
];

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
        <div className="flex items-center gap-4">
          {links.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-all duration-300"
              aria-label={label}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
        <p className="text-muted-foreground text-sm font-mono">
          © {new Date().getFullYear()} Diyorbek Foziljonov. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
