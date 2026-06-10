import { useEffect, useMemo } from 'react';
import PageContent from '../components/PageContent';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { useActiveSectionContext } from '../hooks/useActiveSectionContext';
import emailPreview from '../assets/skills-email-preview.png';
import './SkillsPage.css';

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 1.5v9m0 0L4.5 7m3.5 3.5L11.5 7M2.5 13h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const SECTION_IDS = ['skills'];

export default function SkillsPage() {
  const sectionIds = useMemo(() => SECTION_IDS, []);
  const activeId = useScrollSpy(sectionIds);
  const { setActiveSection } = useActiveSectionContext();

  useEffect(() => {
    setActiveSection(activeId);
    return () => setActiveSection(null);
  }, [activeId, setActiveSection]);

  return (
    <PageContent
      title="Skills"
      description="AI skills for generating on-brand assets."
    >
      <section id="skills" className="skills-section skills-section--compact">
        <div className="skills-grid">
          <div className="skill-card-column">
            <div className="skill-card skill-card--placeholder">
              <div className="skill-card-preview">
                <img src={emailPreview} alt="Email builder preview" className="skill-card-preview-img skill-card-preview-img--bottom" />
              </div>
              <div className="skill-card-info">
                <span className="skill-card-label">Email builder</span>
                <div className="skill-card-downloads">
                  <a href="Email-builder.zip" download className="skill-card-download-link">
                    <DownloadIcon />
                    ZIP
                  </a>
                </div>
              </div>
            </div>
            <p className="skill-card-subtext">
              <span className="skill-subtext-line"><strong>Desktop app:</strong> Rename the zip to <code>Email-builder.skill</code> and drag it into Settings → Capabilities → Skills.</span>
              <span className="skill-subtext-line"><strong>Claude Code (CLI):</strong> Unzip and place the <code>Email-builder</code> folder in <code>~/.claude/skills/</code>, then invoke it with <code>/email-builder</code> or by describing what you need.</span>
            </p>
          </div>
          <div className="skill-card-column">
            <div className="skill-card skill-card--placeholder">
              <div className="skill-card-preview" />
              <div className="skill-card-info">
                <span className="skill-card-label">Slide deck builder</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageContent>
  );
}
