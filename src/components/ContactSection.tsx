import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { profile } from '../data/portfolio';
import { MagneticAnchor, MagneticButton, Reveal, SpotlightPanel } from './MotionPrimitives';

type ContactSectionProps = {
  onOpenTerminal: () => void;
};

export function ContactSection({ onOpenTerminal }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <section className="section contact-section" id="contact">
        <div className="contact-radial-bg" aria-hidden="true" />
        <div className="container">
          <Reveal>
            <SpotlightPanel className="contact-stage">
              <div className="contact-eyebrow">
                <span className="eyebrow-index">06</span>
                <span className="eyebrow-rule" aria-hidden="true" />
                <span className="eyebrow-label">INITIATE CONNECTION</span>
              </div>

              <h2 className="contact-headline">
                Have something <em>interesting</em> to build?
              </h2>

              <p className="contact-lead">
                I&apos;m always glad to connect around backend engineering, distributed systems,
                AI-powered software, and open-source collaboration. Reach out directly via email or
                inspect my repositories and pull requests.
              </p>

              <div className="contact-primary-row">
                <MagneticAnchor
                  className="btn btn-lime btn-lg"
                  href={`mailto:${profile.email}`}
                  aria-label={`Send email to ${profile.email}`}
                >
                  <Mail size={18} aria-hidden="true" />
                  <span>{profile.email}</span>
                </MagneticAnchor>

                <MagneticButton
                  className="btn btn-ghost btn-lg"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                >
                  {copied ? (
                    <>
                      <Check size={17} aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={17} aria-hidden="true" /> Copy Email
                    </>
                  )}
                </MagneticButton>

                <button
                  type="button"
                  className="btn btn-ghost btn-lg btn-resume-blank"
                  disabled
                  aria-label="Resume (no file attached)"
                  title="Resume link intentionally left blank"
                >
                  <FileText size={17} aria-hidden="true" /> Resume
                </button>
              </div>

              <div className="contact-channels">
                <a
                  className="channel-card"
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="channel-icon">
                    <Github size={19} aria-hidden="true" />
                  </div>
                  <div className="channel-info">
                    <span>GITHUB</span>
                    <strong>github.com/{profile.handle}</strong>
                  </div>
                  <ArrowUpRight size={17} aria-hidden="true" className="channel-arrow" />
                </a>

                <a
                  className="channel-card"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="channel-icon">
                    <Linkedin size={19} aria-hidden="true" />
                  </div>
                  <div className="channel-info">
                    <span>LINKEDIN</span>
                    <strong>Gaurav Kumar Thakur</strong>
                  </div>
                  <ArrowUpRight size={17} aria-hidden="true" className="channel-arrow" />
                </a>

                <button
                  type="button"
                  className="channel-card channel-terminal"
                  onClick={onOpenTerminal}
                >
                  <div className="channel-icon icon-cyan">
                    <Terminal size={19} aria-hidden="true" />
                  </div>
                  <div className="channel-info">
                    <span>COMMAND CONSOLE</span>
                    <strong>Query portfolio via CLI</strong>
                  </div>
                  <kbd>⌘K</kbd>
                </button>
              </div>
            </SpotlightPanel>
          </Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a href="#top" className="footer-mark" aria-label="Back to top">
              G<span>//</span>
            </a>
            <div>
              <strong>{profile.name}</strong>
              <p>Backend · Distributed Systems · AI Engineering · Open Source</p>
            </div>
          </div>

          <div className="footer-nav">
            <a href="#identity">Identity</a>
            <a href="#projects">Systems</a>
            <a href="#stack">Ecosystem</a>
            <a href="#open-source">Open Source</a>
            <a href="#experience">Experience</a>
          </div>

          <div className="footer-meta">
            <span>
              © {new Date().getFullYear()} {profile.name.toUpperCase()}
            </span>
            <a href="#top" className="back-top-btn">
              TOP <ArrowUp size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
