import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "GameTradeX",
    description: "Game yo'nalishida test uchun qilingan sayt. Online to'lov tizimi, foydalanuvchilar qulayligi.",
    tags: ["Next.js", "TypeScript", "Stripe",],
    github: "https://github.com",
    live: "https://game-trade-x.vercel.app/",
  },
  {
    title: "Ustalar uchun",
    description: "Ustalar va ish qidirib yurganlar uchun maxsus sayt. Uyingizda biron bir muammo bo'lsa shu yerdan usta topishingiz mumkin. Bu ham test sifatidagi sayt",
    tags: ["React", "Node.js", "TypeScript"],
    github: "https://github.com",
    live: "https://usta-chi.vercel.app/",
  },
  {
    title: "Togenhere",
    description: "Bloger uchun buyurtma berilgan sayt. Togenhere kanali uchun",
    tags: ["TypeScript", "React", "OpenAI",],
    github: "https://github.com",
    live: "https://togenhere.vercel.app/",
  },
  {
    title: "Online Shop",
    description: "Sayt orqali istalgan narsangizni online ravishda sotishingiz mumkin",
    tags: ["TypeScript", "React", "OpenAI",],
    github: "https://github.com",
    live: "https://online-shop-six-ebon.vercel.app/",
  },
  {
    title: "TechNova",
    description: "We Build Modern Digital Solutions Full- stack development, cloud architecture, and AI integration — we turn complex challenges into elegant, scalable software.",
    tags: ["TypeScript", "React"],
    github: "https://github.com",
    live: "https://tech-nova-web-amber.vercel.app/",
  },
  {
    title: "ApexCorp",
    description: "Elevate Your Business Beyond Limits We deliver innovative solutions that drive growth, streamline operations, and transform the way you do business.",
    tags: ["TypeScript", "React",],
    github: "https://github.com",
    live: "https://business-pi-ruby.vercel.app/",
  },

];

const ProjectsSection = () => {
  return (
    <section className="py-24 px-4" id="projects">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-primary text-sm mb-2">{"// Loyihalarim"}</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12">
          Tanlangan ishlar
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-card rounded-lg border border-border p-6 hover:border-primary/40 transition-all duration-300 flex flex-col"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <h3 className="font-heading text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 flex-1 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs font-mono px-2 py-1 rounded bg-secondary text-primary">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <Github size={18} />
                </a>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
