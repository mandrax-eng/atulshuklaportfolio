import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="section-header">
          <span className="section-label">Who I Am</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-content">
          <p className="about-paragraph">
            I'm Atul Shukla, a creative scriptwriter, producer and content strategist from India 
            with a strong passion for storytelling and digital media.
          </p>

          <p className="about-paragraph">
            Over the past few years I have worked across television, digital platforms and social 
            media — writing scripts, producing shows, developing content strategies and building 
            engaging narratives that connect deeply with audiences.
          </p>

          <p className="about-paragraph">
            My journey started with creative digital content where I worked as a scriptwriter for 
            a leading creator, helping develop viral reels and storytelling formats that grew the 
            platform significantly.
          </p>

          <p className="about-paragraph">
            I later worked with India's national broadcaster Doordarshan (Prasar Bharati) where I 
            was involved in scriptwriting, production planning, directing shoots and contributing 
            to post-production storytelling.
          </p>

          <p className="about-paragraph">
            Currently I work as a Creative Producer – Research & Content at News1India, where I 
            lead research-driven storytelling, develop political explainers and manage digital 
            content strategy.
          </p>

          <div className="about-highlights">
            <h3 className="highlights-title">My work involves:</h3>
            <ul className="highlights-list">
              <li>Scriptwriting for political explainers</li>
              <li>Storytelling for digital media</li>
              <li>Research-driven news narratives</li>
              <li>Content strategy for YouTube and social platforms</li>
              <li>Managing creative teams (editors, designers, researchers)</li>
              <li>Producing engaging visual storytelling formats</li>
            </ul>
          </div>

          <p className="about-paragraph about-closing">
            Over the last 3-4 years I have created thousands of videos and pieces of content that 
            have reached millions of viewers across digital platforms.
          </p>

          <p className="about-statement">
            I believe powerful storytelling can inform, influence and inspire audiences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;