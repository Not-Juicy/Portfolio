const ContactSection = () => {
  return (
    <section id="contact" className="px-6 md:px-12 lg:px-20 py-20 md:py-32 border-t border-border/30">
      <div className="max-w-2xl opacity-0 animate-fade-up" style={{ animationDelay: "0.1s" }}>
        <p className="text-xs uppercase tracking-[0.3em] text-primary font-heading mb-3">Get in Touch</p>
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground tracking-tight mb-6">
          Let's create<br />
          something <span className="text-gold-gradient">great</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed mb-10">
          Have a project in mind or just want to chat about design? I'd love to hear from you.
        </p>
        <a
          href="https://t.me/HOUNPUNREAY"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-heading text-sm uppercase tracking-[0.15em] bg-primary text-primary-foreground px-8 py-4 rounded-sm hover:brightness-110 transition-all active:scale-[0.97] font-medium"
        >
          Say Hello →
        </a>
      </div>

      <div className="mt-20 pt-10 border-t border-border/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <p className="text-sm text-muted-foreground">
          © 2026 Houn Punreay. All rights reserved.
        </p>
        <div className="flex flex-wrap gap-6">
          {[
            { name: "GitHub", url: "https://github.com/Not-Juicy" },
            { name: "Telegram", url: "https://t.me/HOUNPUNREAY" }
          ].map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-[0.15em] text-muted-foreground hover:text-primary transition-colors font-heading"
            >
              {social.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;