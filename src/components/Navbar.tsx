const navLinks = ["Work", "About", "Contact"];

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 lg:px-20 py-5 bg-background/60 backdrop-blur-md border-b border-gold-subtle">
      <a href="#" className="text-gold-gradient text-lg font-heading font-semibold tracking-tight">
        HP.
      </a>
      <div className="hidden md:flex items-center gap-10">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-xs text-muted-foreground hover:text-primary transition-colors uppercase tracking-[0.2em] font-heading"
          >
            {link}
          </a>
        ))}
      </div>
      <a
        href="#contact"
        className="text-xs uppercase tracking-[0.2em] font-heading text-primary-foreground bg-primary px-5 py-2.5 rounded-sm hover:brightness-110 transition-all active:scale-[0.97]"
      >
        Let's Talk
      </a>
    </nav>
  );
};

export default Navbar;