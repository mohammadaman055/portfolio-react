'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle, Award, Code, Users, Rocket, Heart } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { aboutData } from '../../data/portfolio-data';

export function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const highlights = [
    { icon: Code, label: 'Clean Code', desc: 'Writing maintainable, scalable solutions' },
    { icon: Rocket, label: 'Performance', desc: 'Optimizing for speed and efficiency' },
    { icon: Users, label: 'Collaboration', desc: 'Team player with strong communication' },
    { icon: Heart, label: 'Open Source', desc: 'Contributing to the developer community' },
    { icon: Award, label: 'Continuous Learning', desc: 'Always exploring new technologies' },
    { icon: CheckCircle, label: 'Best Practices', desc: 'Testing, CI/CD, and code reviews' },
  ];

  return (
    <section
      ref={ref}
      id="about"
      className="section bg-bg-primary"
      aria-labelledby="about-title"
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
            About Me
          </Badge>
          <h2 id="about-title" className="section-title text-text-primary">
            Get to know me <span className="text-gradient">better</span>
          </h2>
          <p className="section-subtitle mt-4">
            A passionate developer who loves crafting elegant solutions to complex problems
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: inView ? 1 : 0, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            {aboutData.description.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="text-text-secondary text-lg leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: inView ? 1 : 0, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.08 }}
                  className="flex items-start gap-3 p-4 bg-bg-card border border-border-primary rounded-xl hover:border-accent-primary/50 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center shrink-0">
                    <highlight.icon className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary">{highlight.label}</h4>
                    <p className="text-sm text-text-muted mt-0.5">{highlight.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats & Skills Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: inView ? 1 : 0, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Stats */}
            <div>
              <h3 className="text-xl font-display font-bold text-text-primary mb-6">By the Numbers</h3>
              <div className="grid grid-cols-2 gap-4">
                {aboutData.stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: inView ? 1 : 0, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="card text-center"
                  >
                    <div className="text-3xl lg:text-4xl font-display font-bold text-gradient mb-1">
                      {stat.value}
                    </div>
                    <div className="text-text-secondary text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tech Stack Preview */}
            <div>
              <h3 className="text-xl font-display font-bold text-text-primary mb-6">Core Stack</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'GraphQL', 'Go', 'Next.js', 'Tailwind'].map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: inView ? 1 : 0, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                    className="badge-primary"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Values */}
            <Card variant="glass">
              <h3 className="text-xl font-display font-bold text-text-primary mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-accent-tertiary" aria-hidden="true" />
                What I Value
              </h3>
              <div className="space-y-3">
                {[
                  'Writing self-documenting, testable code',
                  'Prioritizing developer experience and tooling',
                  'Building accessible, inclusive products',
                  'Sharing knowledge through mentoring and writing',
                  'Embracing failure as a learning opportunity',
                ].map((value, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: inView ? 1 : 0, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.08 }}
                    className="flex items-center gap-3 text-text-secondary"
                  >
                    <CheckCircle className="w-5 h-5 text-accent-success shrink-0" aria-hidden="true" />
                    <span>{value}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}