/**
 * This page will ProjectCard Component
 * Let's explain the Modern Minimalist Design: Reusable card for project display
 * Features: Featured badge, tech stack badges, hover effects
 */

import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  name: string;
  description: string;
  image: string;
  link: string;
  github?: string;
  techStack: string[];
  featured?: boolean;
}

export default function ProjectCard({
  name,
  description,
  image,
  link,
  github,
  techStack,
  featured = false,
}: ProjectCardProps) {
  return (
    <div className="card-hover rounded-lg overflow-hidden border border-border bg-card">
      {/* Let's explain the Project Image */}
      <div className="relative h-64 overflow-hidden bg-secondary">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />

        {/* Let's explain the Featured Badge */}
        {featured && (
          <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
            Featured
          </div>
        )}
      </div>

      {/* Let's explain the Project Info */}
      <div className="p-6 space-y-4">
        <h3 className="text-2xl font-bold text-foreground">{name}</h3>

        <p className="text-foreground leading-relaxed">{description}</p>

        {/* Let's explain the Tech Stack */}
        <div className="flex flex-wrap gap-2 pt-2">
          {techStack.map((tech, index) => (
            <span key={index} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>

        {/* Let's explain the Links */}
        <div className="flex gap-4 pt-4 border-t border-border">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground font-semibold rounded-lg hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            <ExternalLink size={18} />
            View Project
          </a>

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-foreground font-semibold rounded-lg border border-border hover:border-accent transition-all duration-200 hover:scale-105"
            >
              <Github size={18} />
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
