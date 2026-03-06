import React from 'react';
import { Pen, FileText, Film, TrendingUp, Target, Video, Clapperboard, Share2 } from 'lucide-react';
import '../styles/Expertise.css';

const Expertise = () => {
  const skills = [
    { icon: Pen, label: 'Scriptwriting' },
    { icon: FileText, label: 'Content Writing' },
    { icon: Film, label: 'Digital Storytelling' },
    { icon: TrendingUp, label: 'Political Explainers' },
    { icon: Target, label: 'Content Strategy' },
    { icon: Video, label: 'Filmmaking' },
    { icon: Clapperboard, label: 'Direction' },
    { icon: Share2, label: 'Social Media Content' }
  ];

  return (
    <section className="expertise-section">
      <div className="expertise-container">
        <div className="section-header">
          <span className="section-label">Skills & Capabilities</span>
          <h2 className="section-title">Expertise</h2>
        </div>

        <div className="expertise-grid">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div key={index} className="expertise-card">
                <div className="expertise-icon-wrapper">
                  <Icon size={32} className="expertise-icon" />
                </div>
                <h3 className="expertise-label">{skill.label}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Expertise;