import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Code,
  Mail,
  MapPin,
} from 'lucide-react';
import data from '../data/portfolio-data.json';

const skillGroups = [...new Set(data.skills.map((skill) => skill.category))];
const experienceGroups: Array<{ company: string; jobs: typeof data.experience }> = [];

for (const job of data.experience) {
  const lastGroup = experienceGroups[experienceGroups.length - 1];
  if (lastGroup && lastGroup.company === job.company) {
    lastGroup.jobs.push(job);
  } else {
    experienceGroups.push({ company: job.company, jobs: [job] });
  }
}

function externalUrl(value: string) {
  if (!value.trim()) return '';

  try {
    const url = new URL(value.startsWith('http') ? value : `https://${value}`);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

function publicAsset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

function PortfolioPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { personal, about, projects, education, certifications, publications, awards } = data;
  const navigation = [
    { href: '#about', label: 'About' },
    { href: '#work', label: 'Work' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#background', label: 'Background' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}>
        <div className="site-header__inner page-width">
          <a className="brand" href="#home" aria-label={`${personal.name}, home`}>
            <span className="brand__mark">MA</span>
            <span className="brand__name">{personal.name}</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <nav
            id="primary-navigation"
            className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a className="site-nav__contact" href="#contact" onClick={() => setMenuOpen(false)}>
              Get in touch <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero page-width" id="home" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow"><span className="status-mark" />{personal.title} <span className="eyebrow__divider">/</span> {personal.location}</p>
            <h1 id="hero-title">{personal.headline}</h1>
            <p className="hero__credentials">{personal.credentials}</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#work">
                Explore my work <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a
                className="button button--quiet"
                href={externalUrl(personal.social.linkedin)}
                target="_blank"
                rel="noreferrer"
                aria-label="Let’s connect on LinkedIn"
              >
                Let’s connect <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="hero__socials" aria-label="Social links">
              <a href={externalUrl(personal.social.github)} target="_blank" rel="noreferrer">
                <Code size={17} aria-hidden="true" /> GitHub
              </a>
              <a href={externalUrl(personal.social.linkedin)} target="_blank" rel="noreferrer">
                <Briefcase size={17} aria-hidden="true" /> LinkedIn
              </a>
              <a href={`mailto:${personal.email}`}>
                <Mail size={17} aria-hidden="true" /> Email
              </a>
            </div>
          </div>
          <div className="hero__visual">
            <div className="portrait-frame">
              <img src={publicAsset(personal.avatar)} alt={`Portrait of ${personal.name}`} />
            </div>
            <div className="portrait-caption">
              <span className="portrait-caption__label">Based in</span>
              <span className="portrait-caption__place"><MapPin size={15} aria-hidden="true" />{personal.location}</span>
            </div>
            <div className="hero-code" aria-hidden="true">
              <div className="hero-code__header">
                <span>profile.ts</span>
                <span>FOCUS.CONFIG</span>
              </div>
              <pre><code>
                <span className="hero-code__keyword">const</span> focus = [<br />
                {'  '}<span className="hero-code__string">"LLMs"</span>, <span className="hero-code__string">"RAG"</span>, <span className="hero-code__string">"AI agents"</span><br />
                ];
              </code></pre>
            </div>
            <span className="hero__index" aria-hidden="true">01 / 06</span>
          </div>
        </section>

        <section className="metrics page-width" aria-label="Career highlights">
          {about.stats.map((stat, index) => (
            <div className="metric" key={stat.label}>
              <span className="metric__index">0{index + 1}</span>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section>

        <section className="content-section page-width" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <p className="section-heading__number">01 — ABOUT</p>
            <h2 id="about-title">Thoughtful engineering,<br />from idea to production.</h2>
          </div>
          <div className="about-copy">
            {about.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <ul className="focus-list">
              {about.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </div>
        </section>

        <section className="content-section page-width" id="work" aria-labelledby="work-title">
          <div className="section-heading section-heading--row">
            <div>
              <p className="section-heading__number">02 — SELECTED WORK</p>
              <h2 id="work-title">Projects with a purpose.</h2>
            </div>
            <p className="section-heading__aside">A collection of applied AI, intelligent automation, APIs, and software systems built for real workflows.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => {
              const github = externalUrl(project.githubUrl);
              const live = externalUrl(project.liveUrl);

              return (
                <article className={`project-card${project.featured ? ' project-card--featured' : ''}`} key={project.id}>
                  <div className="project-card__topline">
                    <span>0{index + 1}</span>
                    <span className={project.featured ? 'project-card__featured-label' : 'project-card__type'}>
                      {project.featured ? 'Featured' : 'Project'}
                    </span>
                    <span>{project.period}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p className="project-card__detail">{project.longDescription}</p>
                  <div className="project-card__impact">
                    <span className="project-card__impact-label">Outcome</span>
                    <strong>{project.impact.value}</strong>
                    <span>{project.impact.label}</span>
                  </div>
                  {project.highlights.length > 0 && (
                    <ul className="detail-list project-card__highlights">
                      {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  )}
                  <ul className="tag-list" aria-label={`${project.title} technologies`}>
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  {(github || live) && (
                    <div className="project-card__links">
                      {github && <a href={github} target="_blank" rel="noreferrer">Source <ArrowUpRight size={15} aria-hidden="true" /></a>}
                      {live && <a href={live} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={15} aria-hidden="true" /></a>}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="content-section page-width" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <p className="section-heading__number">03 — EXPERIENCE</p>
            <h2 id="experience-title">Work that moves things forward.</h2>
          </div>
          <div className="experience-list">
            {experienceGroups.map((group) => (
              <article className="experience-company" key={group.jobs[0].id}>
                <header className="experience-company__heading">
                  {group.jobs[0].logo ? (
                    <img
                      className="experience-company__logo"
                      src={publicAsset(group.jobs[0].logo)}
                      alt={`${group.company} logo`}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className="experience-company__mark" aria-hidden="true">
                      {group.company.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <div className="experience-company__identity">
                    <p className="eyebrow">Employer</p>
                    <h3>{group.company}</h3>
                    {group.jobs.length > 1 && (
                      <span className="experience-company__count">{group.jobs.length} roles</span>
                    )}
                  </div>
                </header>
                <ol className="experience-company__timeline">
                  {group.jobs.map((job) => (
                    <li className="experience-position" key={job.id}>
                      <div className="experience-position__meta">
                        <span>{job.period}</span>
                        <span>{job.location}</span>
                      </div>
                      <div className="experience-position__body">
                        <h4>{job.role}</h4>
                        {job.description.length > 0 && (
                          <ul className="detail-list">
                            {job.description.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        )}
                        {job.technologies.length > 0 && (
                          <ul className="tag-list">
                            {job.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section" id="skills" aria-labelledby="skills-title">
          <div className="page-width">
            <div className="section-heading section-heading--toolkit">
              <p className="section-heading__number">04 — TOOLKIT</p>
              <h2 id="skills-title">Tools for getting<br />good work done.</h2>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group, index) => (
                <div className="skill-group" key={group}>
                  <div className="skill-group__heading">
                    <h3>{group}</h3>
                    <span className="skill-group__index">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <ul>
                    {data.skills.filter((skill) => skill.category === group).map((skill) => (
                      <li key={skill.name}>{skill.name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section page-width" id="background" aria-labelledby="background-title">
          <div className="section-heading">
            <p className="section-heading__number">05 — BACKGROUND</p>
            <h2 id="background-title">Learning, recognition<br />and research.</h2>
          </div>
          <div className="background-grid">
            <div>
              <h3 className="subsection-title">Education</h3>
              <div className="education-list">
                {education.map((item) => (
                  <article className="education-item" key={item.id}>
                    <img className="education-item__logo" src={publicAsset(item.logo)} alt="" />
                    <div className="education-item__content">
                      <span className="education-item__period">{item.period}</span>
                      <h4>{item.degree}</h4>
                      <p>{item.institution}</p>
                      <span className="muted-copy">{item.field} · {item.description}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div>
              <h3 className="subsection-title">Certifications</h3>
              <ul className="credential-list">
                {certifications.map((certification) => {
                  const url = externalUrl(certification.url);
                  return (
                    <li key={certification.id}>
                      <img className="credential-list__logo" src={publicAsset(certification.logo)} alt="" />
                      <div>
                        <strong>{certification.name}</strong>
                        <span>{certification.issuer}</span>
                      </div>
                      {url && <a href={url} target="_blank" rel="noreferrer" aria-label={`View ${certification.name}`}><ArrowUpRight size={16} aria-hidden="true" /></a>}
                    </li>
                  );
                })}
              </ul>
              <h3 className="subsection-title subsection-title--spaced">Recognition</h3>
              <ul className="recognition-list">
                {awards.map((award) => (
                  <li key={award.name}>
                    <strong>{award.name}</strong>
                    <span>{award.issuer} — {award.description}</span>
                  </li>
                ))}
              </ul>
              {publications.map((publication) => (
                <article className="publication" key={publication.title}>
                  <span>{publication.type} · {publication.year}</span>
                  <h4>{publication.title}</h4>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="page-width contact-section__inner">
            <div>
              <p className="section-heading__number">06 — CONTACT</p>
              <h2 id="contact-title">Have a good problem<br />to solve?</h2>
              <p>Let’s talk about building something useful.</p>
            </div>
            <div className="contact-links">
              <a href={`mailto:${personal.email}`}><Mail size={17} aria-hidden="true" />{personal.email}<ArrowUpRight size={16} aria-hidden="true" /></a>
              <span><MapPin size={17} aria-hidden="true" />{personal.location}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="brand" href="#home">
          <span className="brand__mark">MA</span>
          <span className="brand__name">{personal.name}</span>
        </a>
        <span>© {personal.name}</span>
        <a href="#home">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
      </footer>
    </>
  );
}

export { PortfolioPage };
