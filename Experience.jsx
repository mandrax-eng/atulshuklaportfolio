import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import '../styles/Experience.css';

const Experience = () => {
  const experiences = [
    {
      role: 'Creative Producer – Research & Content',
      company: 'News1India',
      period: 'July 2025 – Present',
      description: 'Working closely with the leadership team to develop research-driven political and social content.',
      responsibilities: [
        'Content strategy for YouTube and social media',
        'Topic research and story development',
        'Scriptwriting for explainers and political analysis',
        'Managing editors, graphic designers and production team',
        'Developing storytelling formats for digital audiences'
      ]
    },
    {
      role: 'Pre & Post Production Assistant',
      company: 'Doordarshan – Prasar Bharati',
      period: 'Nov 2023 – July 2025',
      description: 'Worked on television content production including scripting, directing shoots and contributing to post-production storytelling.',
      responsibilities: [
        'Writing scripts for shows and segments',
        'Assisting in directing field shoots',
        'Coordinating production teams',
        'Contributing to editing style and narrative structure'
      ]
    },
    {
      role: 'Scriptwriter & Content Creator',
      company: 'Aashqeen (YouTube & Instagram Creator)',
      period: 'April 2022 – July 2023',
      description: 'Worked as a dedicated scriptwriter creating viral reels and short-form content.',
      responsibilities: [
        'Developed creative reel concepts',
        'Wrote scripts for viral content',
        'Helped grow Instagram audience from 138K to 365K followers'
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        <div className="section-header">
          <span className="section-label">Career Journey</span>
          <h2 className="section-title">Experience</h2>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker">
                <div className="timeline-dot"></div>
                {index < experiences.length - 1 && <div className="timeline-line"></div>}
              </div>
              
              <div className="timeline-content">
                <div className="experience-header">
                  <div>
                    <h3 className="experience-role">{exp.role}</h3>
                    <div className="experience-company">
                      <Briefcase size={16} />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  <div className="experience-period">
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                </div>
                
                <p className="experience-description">{exp.description}</p>
                
                <div className="responsibilities">
                  <h4 className="responsibilities-title">Responsibilities:</h4>
                  <ul className="responsibilities-list">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;