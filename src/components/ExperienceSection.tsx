import { ArrowUpRight, Award, Briefcase, GraduationCap } from 'lucide-react';
import { achievements, experience, profile } from '../data/portfolio';
import { Reveal, SectionHeading, SpotlightPanel } from './MotionPrimitives';

export function ExperienceSection() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="05"
            label="EXPERIENCE & CREDENTIALS"
            align="split"
            title={
              <>
                Production engineering &amp; <em>verified foundations.</em>
              </>
            }
            intro="Hands-on internship work on data isolation, transactional consistency, and query performance — paired with computer science fundamentals and cloud/AI certifications."
          />
        </Reveal>

        <div className="experience-layout">
          {/* Primary Internship Engineering Dossier */}
          <div className="experience-main">
            {experience.map((exp) => (
              <Reveal key={exp.company}>
                <SpotlightPanel className="exp-dossier">
                  <div className="exp-dossier-head">
                    <div className="exp-role-block">
                      <span className="exp-tag">
                        <Briefcase size={13} aria-hidden="true" /> ENGINEERING INTERNSHIP
                      </span>
                      <h3>{exp.role}</h3>
                      <p className="exp-company">{exp.company}</p>
                    </div>
                    <div className="exp-period-block">
                      <strong>{exp.period}</strong>
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <p className="exp-summary">{exp.summary}</p>

                  <div className="exp-highlights-grid">
                    {exp.highlights.map((item, index) => (
                      <div key={item.area} className="exp-highlight-card">
                        <span className="exp-hl-num">0{index + 1}</span>
                        <div>
                          <h4>{item.area}</h4>
                          <p>{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="exp-stack-row">
                    <span>STACK</span>
                    <div className="stack-tags">
                      {exp.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </SpotlightPanel>
              </Reveal>
            ))}
          </div>

          {/* Education & Credentials Column */}
          <div className="credentials-column">
            <Reveal delay={0.08}>
              <SpotlightPanel className="education-card">
                <div className="cred-head">
                  <GraduationCap size={16} aria-hidden="true" />
                  <span>EDUCATION</span>
                </div>
                <h3>{profile.education.degree}</h3>
                <p className="edu-school">
                  {profile.education.institution} · {profile.education.location}
                </p>
                <div className="edu-meta">
                  <span>{profile.education.period}</span>
                  <span>CGPA {profile.education.cgpa}</span>
                </div>
              </SpotlightPanel>
            </Reveal>

            <Reveal delay={0.14}>
              <SpotlightPanel className="credentials-panel">
                <div className="cred-head">
                  <Award size={16} aria-hidden="true" />
                  <span>ACHIEVEMENTS &amp; CERTIFICATIONS</span>
                </div>

                <div className="credentials-list">
                  {achievements.map((item) =>
                    item.url ? (
                      <a
                        key={item.title}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="credential-row is-linked"
                      >
                        <div>
                          <span className="cred-category">{item.category}</span>
                          <h4>{item.title}</h4>
                          <p>{item.detail}</p>
                        </div>
                        <ArrowUpRight size={16} aria-hidden="true" className="cred-arrow" />
                      </a>
                    ) : (
                      <div key={item.title} className="credential-row">
                        <div>
                          <span className="cred-category">{item.category}</span>
                          <h4>{item.title}</h4>
                          <p>{item.detail}</p>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </SpotlightPanel>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
