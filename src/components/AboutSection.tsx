const stats = [
  { value: "2+", label: "Yillik tajriba" },
  { value: "10+", label: "Tugallangan loyihalar" },
  { value: "20+", label: "Mamnun mijozlar" },
  { value: "4+", label: "Ochiq kodli loyihalar" },
];

const skills = [
  "HTML", "CSS", "React", "Next.js", "TypeScript", "Node.js", "Python",
  "PostgreSQL", "MongoDB", "React Native", "Tailwind CSS", "Redis", "Git",
];

const AboutSection = () => {
  return (
    <section className="py-24 px-4" id="about">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-primary text-sm mb-2">{"// Men haqimda"}</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">
          About
        </h2>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Dasturlash sohasida bir necha yillik tajribaga ega bo‘lib, murakkab tizimlarni ishlab chiqish, optimallashtirish va jamoa bilan samarali ishlash bo‘yicha mustahkam ko‘nikmalarga egaman.
              Zamonaviy texnologiyalar va arxitekturalardan foydalangan holda yuqori sifatli mahsulotlar yaratdim. Backend va frontend yo‘nalishlarida ishlash tajribam mavjud bo‘lib, tizimlarning barqarorligi va kengaytirilishini ta’minlashga alohida e’tibor qarataman.
            </p>
            <p>
              Asosan React va Node.js ekotizimida ishlayman. Sizning kompaniyangizda ishlash orqali o‘z tajribamni yanada boyitish va jamoangizga foyda keltirishga ishonaman.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="bg-card rounded-lg p-5 border border-border text-center" style={{ boxShadow: "var(--shadow-card)" }}>
                <p className="font-heading text-3xl font-bold text-primary mb-1">{value}</p>
                <p className="text-muted-foreground text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <p className="font-mono text-primary text-sm mb-4">{"// Texnologiyalar"}</p>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-md bg-secondary text-secondary-foreground font-mono text-sm border border-border hover:border-primary/40 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
