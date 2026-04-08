const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-12 lg:px-20 pt-24 pb-20">
      {/* Subtle gold radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04]" style={{ background: "radial-gradient(circle, hsl(43 60% 54%), transparent 70%)" }} />

      <div className="relative z-10 max-w-3xl">
        <p
          className="text-xs uppercase tracking-[0.3em] text-primary font-heading mb-6 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          Designer & Developer
        </p>

        <h1
          className="text-[clamp(2.5rem,7vw,5.5rem)] font-heading font-bold leading-[1.02] tracking-[-0.03em] text-foreground mb-6 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.25s" }}
        >
          Houn<br />
          <span className="text-gold-gradient">Punreay</span>
        </h1>

        <p
          className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed max-w-lg mb-10 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          21-year-old IT creative crafting elegant digital experiences through web design, UI/UX, and graphic design.
        </p>

        <div
          className="flex flex-wrap items-center gap-4 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.55s" }}
        >
          <a
            href="#work"
            className="font-heading text-sm uppercase tracking-[0.15em] bg-primary text-primary-foreground px-7 py-3.5 rounded-sm hover:brightness-110 transition-all active:scale-[0.97] font-medium"
          >
            View Work
          </a>
          <a
            href="#about"
            className="font-heading text-sm uppercase tracking-[0.15em] border border-border text-foreground px-7 py-3.5 rounded-sm hover:border-primary/40 hover:text-primary transition-all active:scale-[0.97] font-medium"
          >
            About Me
          </a>
        </div>

        {/* Stats */}
        <div
          className="flex gap-10 mt-16 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.7s" }}
        >
          {[
            { value: "15+", label: "Projects" },
            { value: "3+", label: "Years Experience" },
            { value: "100%", label: "Passion" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl md:text-3xl font-heading font-bold text-gold-gradient">{stat.value}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-[0.15em] mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;