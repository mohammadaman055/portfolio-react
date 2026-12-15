'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award, MapPin, Calendar, Shield } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { education, certifications } from '../../data/portfolio-data';

export function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      ref={ref}
      id="education"
      className="section bg-bg-primary"
      aria-labelledby="education-title"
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
            Education & Certifications
          </Badge>
          <h2 id="education-title" className="section-title text-text-primary">
            Education & <span className="text-gradient">Certifications</span>
          </h2>
          <p className="section-subtitle mt-4">
            Formal education and professional certifications validating expertise
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: inView ? 1 : 0, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h3 className="text-xl font-display font-bold text-text-primary mb-8 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-accent-primary" aria-hidden="true" />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: inView ? 1 : 0, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  <Card variant="hover">
                    <CardContent className="pt-0">
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-xl bg-accent-primary/10 flex items-center justify-center shrink-0">
                          <GraduationCap className="w-7 h-7 text-accent-primary" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            <h4 className="text-lg font-display font-bold text-text-primary">{edu.degree}</h4>
                            {edu.gpa && (
                              <Badge variant="success" size="sm">
                                GPA: {edu.gpa}
                              </Badge>
                            )}
                          </div>
                          <p className="text-accent-primary font-medium mb-1">{edu.field}</p>
                          <p className="text-text-primary font-medium mb-2">{edu.institution}</p>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted mb-3">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                              {edu.period}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                              {edu.location}
                            </span>
                          </div>
                          <p className="text-text-secondary text-sm leading-relaxed">{edu.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: inView ? 1 : 0, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-xl font-display font-bold text-text-primary mb-8 flex items-center gap-2">
              <Award className="w-5 h-5 text-accent-warning" aria-hidden="true" />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: inView ? 1 : 0, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  <Card variant="hover" className="group">
                    <CardContent className="pt-0">
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 w-full p-4 hover:bg-bg-cardHover transition-colors rounded-xl"
                        aria-label={`View ${cert.name} certification`}
                      >
                        <div className="w-12 h-12 rounded-lg bg-accent-warning/10 flex items-center justify-center shrink-0 group-hover:bg-accent-warning/20 transition-colors">
                          <Shield className="w-6 h-6 text-accent-warning" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-text-primary group-hover:text-accent-primary transition-colors truncate">
                            {cert.name}
                          </h4>
                          <p className="text-text-muted text-sm">{cert.issuer}</p>
                          <div className="flex items-center gap-3 mt-1 text-xs text-text-muted">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" aria-hidden="true" />
                              {cert.date}
                            </span>
                            <span className="flex items-center gap-1 font-mono">
                              ID: {cert.credentialId}
                            </span>
                          </div>
                        </div>
                        <Badge variant="ghost" size="sm" className="shrink-0 group-hover:border-accent-primary/50 group-hover:text-accent-primary transition-colors">
                          Verify
                        </Badge>
                      </a>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}