import React from 'react';
import { TrendingUp, Users, Video, Award } from 'lucide-react';
import '../styles/Impact.css';

const Impact = () => {
  const stats = [
    { icon: Video, value: '1000+', label: 'Content Pieces Created' },
    { icon: Users, value: 'Millions', label: 'Views Generated' },
    { icon: TrendingUp, value: '3-4 Years', label: 'Industry Experience' },
    { icon: Award, label: 'Multi-Platform Impact' }
  ];

  return (
    <section className="impact-section">
      <div className="impact-container">
        <div className="impact-content">
          <div className="section-header centered">
            <span className="section-label">Measurable Results</span>
            <h2 className="section-title">Content That Reached Millions</h2>
          </div>

          <p className="impact-description">
            Over the past several years I have created thousands of pieces of content across 
            television, YouTube and social media.
          </p>

          <p className="impact-description">
            My storytelling formats have generated millions of views, helped creators grow their 
            audiences and delivered engaging narratives across entertainment, infotainment and 
            political storytelling.
          </p>

          <div className="stats-grid">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="stat-card">
                  <div className="stat-icon-wrapper">
                    <Icon size={32} className="stat-icon" />
                  </div>
                  {stat.value && <div className="stat-value">{stat.value}</div>}
                  <div className="stat-label">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;