'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Server, Cloud, Wrench, Terminal, BarChart2 } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { skills, type Skill } from '../../data/portfolio-data';
import { cn } from '../../lib/utils';

const skillCategories = [
  { key: 'frontend', label: 'Frontend', icon: Code, color: 'text-accent-primary', bg: 'bg-accent-primary/10' },
  { key: 'backend', label: 'Backend', icon: Server, color: 'text-accent-secondary', bg: 'bg-accent-secondary/10' },
  { key: 'devops', label: 'DevOps & Cloud', icon: Cloud, color: 'text-accent-tertiary', bg: 'bg-accent-tertiary/10' },
  { key: 'tools', label: 'Tools & Workflow', icon: Wrench, color: 'text-accent-success', bg: 'bg-accent-success/10' },
  { key: 'languages', label: 'Languages', icon: Terminal, color: 'text-accent-warning', bg: 'bg-accent-warning/10' },
];

export function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      ref={ref}
      id="skills"
      className="section bg-bg-primary"
      aria-labelledby="skills-title"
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
            Technical Skills
          </Badge>
          <h2 id="skills-title" className="section-title text-text-primary">
            My <span className="text-gradient">toolkit</span>
          </h2>
          <p className="section-subtitle mt-4">
            Technologies and tools I work with daily to build robust, scalable applications
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: inView ? 1 : 0, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Skill categories">
            {skillCategories.map((category, index) => (
              <button
                key={category.key}
                role="tab"
                aria-selected={index === 0}
                aria-controls={`panel-${category.key}`}
                id={`tab-${category.key}`}
                className={cn(
                  'px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary',
                  index === 0
                    ? 'bg-gradient-to-r from-accent-primary to-accent-secondary text-bg-primary shadow-glow'
                    : 'bg-bg-card text-text-secondary border border-border-primary hover:border-accent-primary/50 hover:text-text-primary'
                )}
                onClick={() => document.getElementById(`panel-${category.key}`)?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="flex items-center gap-2">
                  <category.icon className={cn('w-4 h-4', category.color)} aria-hidden="true" />
                  {category.label}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Skill Panels */}
        <div className="space-y-12" role="tabpanel">
          {skillCategories.map((category, catIndex) => {
            const categorySkills = skills.filter(s => s.category === category.key);
            const sortedSkills = [...categorySkills].sort((a, b) => (b.level ?? 0) - (a.level ?? 0));
            const ratedSkills = categorySkills.filter((skill) => skill.level !== undefined);
            const averageLevel = ratedSkills.length
              ? ` · Avg proficiency: ${Math.round(ratedSkills.reduce((total, skill) => total + (skill.level ?? 0), 0) / ratedSkills.length)}%`
              : '';

            return (
              <motion.div
                key={category.key}
                id={`panel-${category.key}`}
                role="tabpanel"
                aria-labelledby={`tab-${category.key}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: inView ? 1 : 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + catIndex * 0.1 }}
                className="space-y-6"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3">
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', category.bg)}>
                    <category.icon className={cn('w-6 h-6', category.color)} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-text-primary">{category.label}</h3>
                    <p className="text-text-muted text-sm mt-0.5">
                      {categorySkills.length} technologies{averageLevel}
                    </p>
                  </div>
                </div>

                {/* Skills Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sortedSkills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: inView ? 1 : 0, y: 0, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.2 + catIndex * 0.1 + skillIndex * 0.03 }}
                      className="card-hover group"
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', category.bg)}>
                            <category.icon className={cn('w-5 h-5', category.color)} aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-medium text-text-primary truncate">{skill.name}</h4>
                            <p className="text-xs text-text-muted capitalize">{category.label}</p>
                          </div>
                        </div>
                        {skill.level !== undefined && (
                          <span className="text-lg font-display font-bold text-text-primary shrink-0">
                            {skill.level}%
                          </span>
                        )}
                      </div>

                      {/* Progress Bar */}
                      {skill.level !== undefined && (
                        <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 1.2, delay: 0.3 + catIndex * 0.1 + skillIndex * 0.03, ease: 'easeOut' }}
                            className="h-full rounded-full bg-accent-primary"
                            role="progressbar"
                            aria-valuenow={skill.level}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={`${skill.name} proficiency: ${skill.level}%`}
                          />
                        </div>
                      )}

                      {/* Hover Details */}
                      {skill.level !== undefined && (
                        <div className="mt-3 pt-3 border-t border-border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-text-muted">Proficiency Level</span>
                            <Badge variant="outline" size="sm" className={cn(category.color.replace('text-', 'border-'), category.color.replace('text-', 'text-'))}>
                              {skill.level >= 90 ? 'Expert' : skill.level >= 75 ? 'Advanced' : skill.level >= 60 ? 'Intermediate' : 'Learning'}
                            </Badge>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Skill Cloud Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: inView ? 1 : 0, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <Card variant="glass">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-display font-bold text-text-primary flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                Skill Distribution
              </h3>
              <Badge variant="secondary">Interactive</Badge>
            </div>
            <SkillCloud skills={skills} />
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

function SkillCloud({ skills }: { skills: Skill[] }) {
  const ratedSkills = skills.filter((skill): skill is Skill & { level: number } => skill.level !== undefined);
  const maxLevel = Math.max(...ratedSkills.map((skill) => skill.level), 0);
  const minLevel = Math.min(...ratedSkills.map((skill) => skill.level), 0);
  const levelRange = maxLevel - minLevel;

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 min-h-[200px]" role="img" aria-label="Skill proficiency cloud visualization">
      {[...skills]
        .sort((a: Skill, b: Skill) => (b.level ?? 0) - (a.level ?? 0))
        .map((skill: Skill, index: number) => {
          const ratio = levelRange > 0 ? ((skill.level ?? minLevel) - minLevel) / levelRange : 0.5;
          const size = 0.75 + ratio * 1.25;
          const opacity = 0.5 + ratio * 0.5;

          return (
            <motion.span
              key={`${skill.category}-${skill.name}`}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.02 }}
              className="cursor-default group"
              style={{
                fontSize: `${size}rem`,
                opacity,
                transformOrigin: 'center',
              }}
              whileHover={{ scale: 1.1, opacity: 1 }}
            >
              <Badge
                variant="ghost"
                className={cn(
                  'whitespace-nowrap transition-all duration-200',
                  'group-hover:bg-accent-primary/10 group-hover:text-accent-primary group-hover:border-accent-primary/50',
                  'group-hover:shadow-glow'
                )}
              >
                {skill.name}
                {skill.level !== undefined && (
                  <span className="ml-1 text-[0.7em] font-mono text-text-muted">
                    {skill.level}%
                  </span>
                )}
              </Badge>
            </motion.span>
          );
        })}
    </div>
  );
}