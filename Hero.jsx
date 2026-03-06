import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from './ui/button';
import '../styles/Hero.css';

const Hero = ({ scrollY }) => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-image-wrapper">
            <div className="hero-image-border">
              <img 
                src="https://customer-assets.emergentagent.com/job_5a7b668a-4925-433d-a9a7-e96d89ea2280/artifacts/tct2gep0_IMG-20251223-WA0021.jpg" 
                alt="Atul Shukla - Creative Scriptwriter" 
                className="hero-image"
              />
            </div>
          </div>

          <div className="hero-text">
            <h1 className="hero-name">
              <span className="name-line">ATUL SHUKLA</span>
            </h1>
            <div className="hero-title">
              <span className="title-item">Creative Scriptwriter</span>
              <span className="title-divider">|</span>
              <span className="title-item">Content Strategist</span>
              <span className="title-divider">|</span>
              <span className="title-item">Producer</span>
            </div>
            
            <p className="hero-description">
              I am a creative storyteller and media professional specializing in political explainers, 
              infotainment content, and digital storytelling. I craft narratives that connect with 
              audiences emotionally while delivering powerful information.
            </p>
            
            <p className="hero-description">
              Over the past several years I have written and produced thousands of pieces of content 
              across YouTube, television and social media — generating millions of views and helping 
              brands and creators grow their digital presence.
            </p>

            <div className="hero-buttons">
              <Button 
                onClick={() => scrollToSection('work')}
                className="btn-primary"
              >
                View Work
                <ArrowRight className="btn-icon" size={20} />
              </Button>
              <Button 
                onClick={() => scrollToSection('contact')}
                variant="outline"
                className="btn-secondary"
              >
                Contact
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll-indicator">
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;