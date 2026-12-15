'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Mail, Code, Terminal, Zap } from 'lucide-react';
import { Button } from '../ui/Button';
import { personalInfo } from '../../data/portfolio-data';

export function Hero() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const socialLinks = [
    { 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
        </svg>
      ), 
      href: personalInfo.social.github, 
      label: 'GitHub' 
    },
    { 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ), 
      href: personalInfo.social.linkedin, 
      label: 'LinkedIn' 
    },
    { 
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ), 
      href: personalInfo.social.twitter, 
      label: 'Twitter' 
    },
    { icon: <Mail className="w-5 h-5" aria-hidden="true" />, href: personalInfo.social.email, label: 'Email' },
  ];

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-primary"
      aria-labelledby="hero-title"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-accent-tertiary/5 rounded-full blur-3xl animate-pulse-slow" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fillRule=%22evenodd%22%3E%3Cg fill=%22%2358a6ff%22 fillOpacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />

        {/* Floating Code Particles */}
        <FloatingParticles count={20} />
      </div>

      <div className="relative container px-4 py-20 lg:py-28">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg-card border border-border-primary mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-accent-success animate-pulse" aria-hidden="true" />
                <span className="text-sm font-medium text-text-secondary">Available for freelance & full-time opportunities</span>
              </motion.div>

              {/* Name */}
              <motion.h1
                id="hero-title"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-5xl lg:text-7xl font-display font-bold tracking-tight leading-tight mb-6"
              >
                <span className="text-text-primary">Hi, I'm </span>
                <span className="text-gradient">{personalInfo.name}</span>
              </motion.h1>

              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mb-8"
              >
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-6 mb-4">
                  <span className="text-xl lg:text-2xl font-medium text-text-secondary">
                    {personalInfo.title}
                  </span>
                  <div className="flex items-center gap-2 text-text-muted">
                    <span className="w-px h-6 bg-border-primary" aria-hidden="true" />
                    <span className="text-sm flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-accent-primary" aria-hidden="true" />
                      {personalInfo.location}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-10"
              >
                <Button size="lg" asChild>
                  <a href="#projects" className="flex items-center gap-2">
                                  <span className="flex items-center gap-2">
                                    View Projects
                                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                  </span>
                  </a>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <a href="#contact" className="flex items-center gap-2">
                                  <span className="flex items-center gap-2">
                                    Get In Touch
                                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                  </span>
                  </a>
                </Button>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="flex items-center gap-4"
              >
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="w-11 h-11 rounded-lg bg-bg-card border border-border-primary flex items-center justify-center text-text-secondary hover:text-accent-primary hover:border-accent-primary/50 hover:bg-bg-cardHover transition-all duration-200 group"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Right Side - Terminal/Code Display */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <TerminalWindow inView={inView} />
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
            aria-hidden="true"
          >
            <span className="text-xs font-medium uppercase tracking-wider">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-border-primary rounded-full flex justify-center pt-2"
            >
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-accent-primary"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FloatingParticles({ count }: { count: number }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.5 + 0.1,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded bg-accent-primary"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [p.opacity, p.opacity * 0.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function TerminalWindow({ inView }: { inView: boolean }) {
  const codeLines = [
    { prompt: 'aman@dev:~$', command: 'whoami', output: 'Full Stack Developer', delay: 0 },
    { prompt: 'aman@dev:~$', command: 'cat skills.json', output: '{"React": 95, "TypeScript": 90, "Node.js": 90, "Go": 70}', delay: 0.8 },
    { prompt: 'aman@dev:~$', command: 'git status', output: 'On branch main\nYour branch is up to date.', delay: 1.6 },
    { prompt: 'aman@dev:~$', command: 'npm run build', output: '✓ Built successfully in 2.3s', delay: 2.4 },
    { prompt: 'aman@dev:~$', command: 'deploy --prod', output: '🚀 Deploying to production...', delay: 3.2 },
    { prompt: 'aman@dev:~$', command: '', output: '✨ Live at aman.dev', delay: 4.0 },
  ];

  return (
    <div className="terminal-window group relative overflow-hidden">
      {/* Terminal Header */}
      <div className="terminal-header">
        <div className="flex items-center gap-1.5">
          <span className="terminal-btn bg-accent-error" aria-label="Close" />
          <span className="terminal-btn bg-accent-warning" aria-label="Minimize" />
          <span className="terminal-btn bg-accent-success" aria-label="Maximize" />
        </div>
        <div className="flex-1 text-center text-text-muted text-xs font-mono">
          aman@dev:~$ 
        </div>
        <div className="flex items-center gap-2">
          <Code className="w-4 h-4 text-accent-primary" aria-hidden="true" />
          <span className="text-xs text-text-muted px-2 py-1 bg-bg-primary rounded">main.ts</span>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="terminal-body font-mono text-sm leading-relaxed min-h-[300px] max-h-[400px] overflow-y-auto">
        <div className="space-y-3">
          {codeLines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: inView ? 1 : 0, y: 0 }}
              transition={{ duration: 0.4, delay: line.delay + (inView ? 0.5 : 0) }}
              className="flex items-start gap-3"
            >
              <span className="text-accent-success whitespace-nowrap shrink-0">{line.prompt}</span>
              <span className="text-accent-primary whitespace-nowrap shrink-0">{line.command}</span>
              {line.output && (
                <motion.pre
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3, delay: line.delay + 0.3 + (inView ? 0.5 : 0) }}
                  className="text-text-secondary whitespace-pre-wrap font-mono text-sm leading-relaxed"
                >
                  {line.output}
                </motion.pre>
              )}
            </motion.div>
          ))}

          {/* Blinking Cursor */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 4.5 }}
            className="flex items-center gap-3 mt-4"
          >
            <span className="text-accent-success">aman@dev:~$</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-4 h-5 bg-accent-primary inline-block animate-pulse"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="terminal-header border-t border-border-primary">
        <div className="flex items-center gap-4 text-xs text-text-muted">
          <span className="flex items-center gap-1">
            <Terminal className="w-3 h-3" aria-hidden="true" />
            TypeScript
          </span>
          <span className="flex items-center gap-1">
            <Zap className="w-3 h-3" aria-hidden="true" />
            2.3s
          </span>
          <span className="flex items-center gap-1 ml-auto">
            Ln 42, Col 12
          </span>
        </div>
      </div>
    </div>
  );
}