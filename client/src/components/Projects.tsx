/**
 * This page will define Projects Component
 * Let's explain the Modern Minimalist Design: Grid layout with project cards
 * Features: Project array, .map() rendering, conditional featured badge
 */

import ProjectCard from "./ProjectCard";

interface Project {
  id: number;
  name: string;
  description: string;
  image: string;
  link: string;
  github?: string;
  techStack: string[];
  featured: boolean;
}

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  // Let's explain the Separate featured and regular projects
  const featuredProjects = projects.filter(p => p.featured);
  const regularProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-20 md:py-32 bg-secondary">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Featured Projects
        </h2>
        <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
          Explore some of the web applications I’ve developed using modern
          technologies and thoughtful user experiences.
        </p>

        {/* Let's explain the Featured Projects Grid */}
        {featuredProjects.length > 0 && (
          <div className="mb-20">
            <h3 className="text-2xl font-semibold text-foreground mb-8">
              Real-World Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredProjects.map(project => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </div>
        )}

        {/* Let's explain the All Projects Grid */}
        {regularProjects.length > 0 && (
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-8">
              Other Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularProjects.map(project => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </div>
        )}

        {/* Let's explain the Empty State */}
        {projects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">
              New projects are on the way.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
