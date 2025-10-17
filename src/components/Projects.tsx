import { ArrowRight } from 'lucide-react';
import projectLibrary from '@/assets/project-library.jpg';
import projectSkyscraper from '@/assets/project-skyscraper.jpg';

const Projects = () => {
  const projects = [
    {
      id: 1,
      category: '1. City marks',
      location: 'Tokyo, Japan',
      title: 'City Library.',
      image: projectLibrary,
    },
    {
      id: 2,
      category: '2. Interior design',
      location: 'Abu Dhabi',
      title: 'Skyscraper',
      image: projectSkyscraper,
    },
  ];

  return (
    <section id="projects" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg mb-6 h-[600px]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="space-y-3">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {project.category}
                </p>
                <h3 className="text-3xl md:text-4xl font-serif">
                  {project.location}
                </h3>
                <h4 className="text-2xl md:text-3xl font-serif opacity-80">
                  {project.title}
                </h4>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors group"
                >
                  <span className="italic lowercase font-serif">Learn more</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
