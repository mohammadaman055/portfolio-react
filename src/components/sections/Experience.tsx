'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Building2, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { experience } from '../../data/portfolio-data';
import { cn } from '../../lib/utils';

const typeStyles: Record<string, { bg: string; text: string; border: string; label: string }> = {
  'full-time': { bg: 'bg-accent-primary/10', text: 'text-accent-primary', border: 'border-accent-primary/20', label: 'Full-time' },
  'part-time': { bg: 'bg-accent-secondary/10', text: 'text-accent-secondary', border: 'border-accent-secondary/20', label: 'Part-time' },
  'contract': { bg: 'bg-accent-tertiary/10', text: 'text-accent-tertiary', border: 'border-accent-tertiary/20', label: 'Contract' },
  'internship': { bg: 'bg-accent-success/10', text: 'text-accent-success', border: 'border-accent-success/20', label: 'Internship' },
};

export function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      ref={ref}
      id="experience"
      className="section bg-bg-primary"
      aria-labelledby="experience-title"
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
            Professional Journey
          </Badge>
          <h2 id="experience-title" className="section-title text-text-primary">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="section-subtitle mt-4">
            Building impactful products at scale across diverse teams and technologies
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: inView ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-primary to-accent-secondary"
            aria-hidden="true"
          />

          <div className="space-y-12 relative">
            {experience.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: inView ? 1 : 0, x: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + index * 0.12 }}
                className="relative pl-20"
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 top-2 w-10 h-10 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: inView ? 1 : 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.12, type: 'spring', stiffness: 200 }}
                    className="w-4 h-4 rounded-full bg-accent-primary border-4 border-bg-primary shadow-glow relative z-10"
                  />
                  <div className="absolute w-2 h-2 rounded-full bg-accent-primary animate-pulse" aria-hidden="true" />
                </div>

                {/* Job Card */}
                <Card variant="hover" className="relative">
                  <CardContent className="pt-0">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="text-xl font-display font-bold text-text-primary">{job.role}</h3>
                          <Badge
                            variant="outline"
                            className={cn(
                              typeStyles[job.type].border,
                              typeStyles[job.type].text
                            )}
                          >
                            {typeStyles[job.type].label}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-text-secondary text-sm flex-wrap">
                          <span className="flex items-center gap-1 font-medium text-text-primary">
                            <Building2 className="w-4 h-4" aria-hidden="true" />
                            {job.company}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" aria-hidden="true" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" aria-hidden="true" />
                            {job.period}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-3 mb-6">
                      {job.description.map((desc, descIndex) => (
                        <motion.div
                          key={descIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: inView ? 1 : 0, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.2 + index * 0.12 + descIndex * 0.05 }}
                          className="flex items-start gap-3 text-text-secondary"
                        >
                          <CheckCircle className="w-5 h-5 text-accent-success shrink-0 mt-0.5" aria-hidden="true" />
                          <p className="leading-relaxed">{desc}</p>
                        </motion.div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="pt-4 border-t border-border-primary">
                      <div className="flex items-center gap-2 text-sm text-text-muted mb-3">
                        <Briefcase className="w-4 h-4" aria-hidden="true" />
                        <span>Technologies:</span>
                      </div>
                      <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
                        {job.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: inView ? 1 : 0, scale: 1 }}
                            transition={{ duration: 0.2, delay: 0.3 + index * 0.12 + techIndex * 0.03 }}
                          >
                            <Badge variant="ghost" size="sm" className="hover:border-accent-primary/50 hover:text-accent-primary transition-colors">
                              {tech}
                            </Badge>
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Current Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="absolute left-4 top-2 w-10 h-10 flex items-center justify-center"
          >
            <div className="w-4 h-4 rounded-full bg-accent-success border-4 border-bg-primary animate-pulse" aria-label="Current position" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}