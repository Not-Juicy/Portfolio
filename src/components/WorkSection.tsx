import projectUiux from "@/assets/project-uiux.jpg";
import projectWebdesign from "@/assets/project-webdesign.jpg";
import projectBranding from "@/assets/project-branding.jpg";
import projectDashboard from "@/assets/project-dashboard.jpg";
import projectPoster from "@/assets/project-poster.jpg";
import projectEcommerce from "@/assets/project-ecommerce.jpg";

const projects = [
  { image: projectUiux, title: "Mobile App UI", category: "UI/UX", w: 800, h: 1000 },
  { image: projectWebdesign, title: "Luxury Brand Website", category: "Web Design", w: 800, h: 600 },
  { image: projectBranding, title: "Brand Identity System", category: "Graphic Design", w: 800, h: 800 },
  { image: projectDashboard, title: "Analytics Dashboard", category: "UI/UX", w: 800, h: 600 },
  { image: projectPoster, title: "Art Direction", category: "Graphic Design", w: 800, h: 1100 },
  { image: projectEcommerce, title: "E-Commerce Platform", category: "Web Design", w: 800, h: 700 },
];

const WorkSection = () => {
  return (
    <section id="work" className="px-6 md:px-12 lg:px-20 py-20 md:py-32">
      <div className="mb-14 opacity-0 animate-fade-up" style={{ animationDelay: "0.1s" }}>
        <p className="text-xs uppercase tracking-[0.3em] text-primary font-heading mb-3">Selected Work</p>
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground tracking-tight">
          Featured Projects
        </h2>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {projects.map((project, i) => (
          <div
            key={project.title}
            className="break-inside-avoid group relative overflow-hidden rounded-lg cursor-pointer opacity-0 animate-fade-up"
            style={{ animationDelay: `${0.15 + i * 0.1}s` }}
          >
            <img
              src={project.image}
              alt={project.title}
              width={project.w}
              height={project.h}
              loading="lazy"
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-background/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
              <span className="text-xs uppercase tracking-[0.2em] text-primary font-heading mb-2">{project.category}</span>
              <span className="text-lg font-heading font-semibold text-foreground">{project.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkSection;