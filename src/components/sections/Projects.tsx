'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Star, Code } from 'lucide-react';
import { Card, CardContent, CardTitle, CardDescription } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { projects, personalInfo } from '../../data/portfolio-data';

const GithubIcon = ({ className = '', ariaHidden = true }: { className?: string; ariaHidden?: boolean }) => (
  <svg className={`w-5 h-5 ${className}`} fill="currentColor" viewBox="0 0 24 24" aria-hidden={ariaHidden}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

export function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section
      ref={ref}
      id="projects"
      className="section bg-bg-primary"
      aria-labelledby="projects-title"
    >
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: inView ? 1 : 0, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge variant="secondary" className="mb-4">
            Featured Work
          </Badge>
          <h2 id="projects-title" className="section-title text-text-primary">
            Selected <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-subtitle mt-4">
            A collection of projects showcasing my expertise across full-stack development, cloud architecture, and developer tools
          </p>
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: inView ? 1 : 0, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-16"
        >
          <h3 className="text-xl font-display font-bold text-text-primary mb-8 flex items-center gap-2">
            <Star className="w-5 h-5 text-accent-warning" aria-hidden="true" />
            Featured Projects
          </h3>
          <div className="grid lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} featured inView={inView} />
            ))}
          </div>
        </motion.div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: inView ? 1 : 0, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h3 className="text-xl font-display font-bold text-text-primary mb-8 flex items-center gap-2">
            <Code className="w-5 h-5 text-accent-primary" aria-hidden="true" />
            More Projects
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} featured={false} inView={inView} />
            ))}
          </div>
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: inView ? 1 : 0, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Button variant="ghost" size="lg" asChild>
            <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      <GithubIcon className="w-5 h-5" aria-hidden="true" />
                      View All on GitHub
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, featured, inView }: { project: typeof projects[0]; index: number; featured: boolean; inView: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: inView ? 1 : 0, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
      className="group"
    >
      <Card variant="hover" className="h-full flex flex-col overflow-hidden">
        {/* Project Image/Preview */}
        <div className="relative aspect-video mb-4 overflow-hidden rounded-lg bg-bg-tertiary">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 via-transparent to-accent-secondary/10" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Code className="w-12 h-12 text-accent-primary/30" aria-hidden="true" />
          </div>
          {featured && (
            <div className="absolute top-3 right-3">
              <Badge variant="warning" className="shadow-glow">
                <Star className="w-3 h-3 mr-1" aria-hidden="true" />
                Featured
              </Badge>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <div className="flex gap-2 w-full justify-center">
              <Button size="sm" variant="secondary" asChild className="w-full sm:w-auto">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                              <GithubIcon />
                              Code
                </a>
              </Button>
              {project.liveUrl && (
                <Button size="sm" variant="ghost" asChild className="w-full sm:w-auto">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                Live Demo
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>

        <CardContent className="flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-3">
            <CardTitle className="text-lg flex-1 pr-2">{project.title}</CardTitle>
            <span className="text-xs text-text-muted font-mono shrink-0">{project.year}</span>
          </div>
          <CardDescription className="mb-4 flex-1">{project.description}</CardDescription>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2 mb-4" role="list" aria-label="Technologies used">
            {project.tags.slice(0, 6).map((tag) => (
              <Badge key={tag} variant="outline" size="sm" className="group-hover:border-accent-primary/50 group-hover:text-accent-primary transition-colors">
                {tag}
              </Badge>
            ))}
            {project.tags.length > 6 && (
              <Badge variant="ghost" size="sm" className="text-text-muted">
                +{project.tags.length - 6} more
              </Badge>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-3 border-t border-border-primary mt-auto">
            <Button size="sm" variant="ghost" asChild className="flex-1">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1 w-full">
                          <GithubIcon />
                          <span className="hidden sm:inline">Code</span>
              </a>
            </Button>
            {project.liveUrl && (
              <Button size="sm" variant="secondary" asChild className="flex-1">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1 w-full">
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                            <span className="hidden sm:inline">Live</span>
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.article>
  );
}