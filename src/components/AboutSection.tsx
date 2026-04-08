const skills = [
  { name: "UI/UX Design", tools: "Figma, Adobe XD" },
  { name: "Web Design", tools: "HTML, CSS, React" },
  { name: "Graphic Design", tools: "Photoshop, Illustrator" },
  { name: "Prototyping", tools: "Figma, Framer" },
];

const AboutSection = () => {
  return (
    <section id="about" className="px-6 md:px-12 lg:px-20 py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-16 max-w-6xl">
        <div className="opacity-0 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <p className="text-xs uppercase tracking-[0.3em] text-primary font-heading mb-3">About</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground tracking-tight mb-6">
            Crafting digital<br />
            <span className="text-gold-gradient">experiences</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            I'm Houn Punreay, a 21-year-old IT student and designer based with a deep passion for creating beautiful, functional digital products. I believe that great design is invisible — it just works.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            My approach combines clean aesthetics with thoughtful user experience. Whether it's a brand identity, a web interface, or a complete UI system, I focus on the details that make the difference.
          </p>
        </div>

        <div className="opacity-0 animate-fade-up" style={{ animationDelay: "0.25s" }}>
          <p className="text-xs uppercase tracking-[0.3em] text-primary font-heading mb-6">Skills & Tools</p>
          <div className="space-y-0">
            {skills.map((skill, i) => (
              <div key={skill.name} className="flex items-center justify-between py-5 border-b border-border/50 group">
                <span className="font-heading font-medium text-foreground group-hover:text-primary transition-colors">
                  {String(i + 1).padStart(2, "0")}. {skill.name}
                </span>
                <span className="text-sm text-muted-foreground">{skill.tools}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;