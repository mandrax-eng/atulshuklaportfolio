import React, { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';
import '../styles/FeaturedWork.css';

const FeaturedWork = () => {
  const [hoveredVideo, setHoveredVideo] = useState(null);

  const politicalExplainers = [
    { id: 'l4i5n9NOIac', title: 'Political Explainer 1', thumbnail: 'https://img.youtube.com/vi/l4i5n9NOIac/maxresdefault.jpg' },
    { id: 'y5CVmc8a9Ck', title: 'Political Explainer 2', thumbnail: 'https://img.youtube.com/vi/y5CVmc8a9Ck/maxresdefault.jpg' },
    { id: 'AVWdkE83Z1U', title: 'Political Explainer 3', thumbnail: 'https://img.youtube.com/vi/AVWdkE83Z1U/maxresdefault.jpg' },
    { id: 'W-GEfDkst6M', title: 'Political Explainer 4', thumbnail: 'https://img.youtube.com/vi/W-GEfDkst6M/maxresdefault.jpg' }
  ];

  const infotainmentReels = [
    { url: 'https://www.instagram.com/reel/DRpL5lQj8JO/', id: 'DRpL5lQj8JO', title: 'Infotainment Reel 1' },
    { url: 'https://www.instagram.com/reel/DRzfDsDDyH8/', id: 'DRzfDsDDyH8', title: 'Infotainment Reel 2' },
    { url: 'https://www.instagram.com/reel/DRcTHnWD1vP/', id: 'DRcTHnWD1vP', title: 'Infotainment Reel 3' }
  ];

  const entertainmentReels = [
    { url: 'https://www.instagram.com/reel/CdgFcLXjKL2/', id: 'CdgFcLXjKL2', title: 'Entertainment Sketch 1' },
    { url: 'https://www.instagram.com/reel/CjX7QRUDtNs/', id: 'CjX7QRUDtNs', title: 'Entertainment Sketch 2' }
  ];

  return (
    <section id="work" className="featured-work-section">
      <div className="featured-work-container">
        <div className="section-header">
          <span className="section-label">Portfolio Showcase</span>
          <h2 className="section-title">Featured Work</h2>
        </div>

        {/* Political Explainers */}
        <div className="work-category">
          <h3 className="category-title">Political Explainers</h3>
          <div className="youtube-grid">
            {politicalExplainers.map((video, index) => (
              <a
                key={index}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="youtube-card"
                onMouseEnter={() => setHoveredVideo(video.id)}
                onMouseLeave={() => setHoveredVideo(null)}
              >
                <div className="video-thumbnail-wrapper">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="video-thumbnail"
                  />
                  <div className="video-overlay">
                    <div className="play-button">
                      <Play size={32} fill="#d4af37" color="#d4af37" />
                    </div>
                  </div>
                </div>
                <div className="video-info">
                  <ExternalLink size={16} className="external-icon" />
                  <span>Watch on YouTube</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Infotainment Content */}
        <div className="work-category">
          <h3 className="category-title">Infotainment Content</h3>
          <div className="instagram-grid">
            {infotainmentReels.map((reel, index) => (
              <a
                key={index}
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="instagram-card"
              >
                <div className="reel-wrapper">
                  <iframe
                    src={`${reel.url}embed`}
                    className="instagram-embed"
                    frameBorder="0"
                    scrolling="no"
                    title={reel.title}
                    loading="lazy"
                  ></iframe>
                  <div className="reel-overlay">
                    <Play size={24} fill="#ffffff" color="#ffffff" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Entertainment & Sketch Content */}
        <div className="work-category">
          <h3 className="category-title">Entertainment & Sketch Content</h3>
          <div className="instagram-grid">
            {entertainmentReels.map((reel, index) => (
              <a
                key={index}
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="instagram-card"
              >
                <div className="reel-wrapper">
                  <iframe
                    src={`${reel.url}embed`}
                    className="instagram-embed"
                    frameBorder="0"
                    scrolling="no"
                    title={reel.title}
                    loading="lazy"
                  ></iframe>
                  <div className="reel-overlay">
                    <Play size={24} fill="#ffffff" color="#ffffff" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;