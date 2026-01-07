import React from 'react';
import { useNavigate } from 'react-router-dom';
import './VorVerse_dec.css';
import Gear5Image from './Gear5-enh.png';

const VorVerse: React.FC = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleVisitWebsite = () => {
    window.open('https://centurion-e7be1.web.app/', '_blank');
  };

  const vortexVerseData = {
    title: "VoxelVerse",
    subtitle: "Transform Ideas into 3D Reality",
    description: "VoxelVerse is an interactive mind-blowing application that utilizes cutting-edge AI technology to transform your creative visions into stunning 3D models. Experience the future of digital art creation where every idea becomes a masterpiece. Our advanced algorithms analyze your concepts and bring them to life with unprecedented detail and realism.",
    callToAction: "Join thousands of creators who have revolutionized their workflow with VoxelVerse. Perfect for games, architecture, and VR experiences. Achieve professional results in minutes, not hours.",
    features: [
      {
        title: "AI-Powered Creation",
        description: "Advanced algorithms that understand and transform your creative concepts",
        icon: "🤖"
      },
      {
        title: "Stunning 3D Models",
        description: "Generate professional-quality 3D assets with unprecedented detail",
        icon: "🎨"
      },
      {
        title: "Lightning Fast",
        description: "Achieve professional results in minutes, not hours",
        icon: "⚡"
      },
      {
        title: "Multiple Use Cases",
        description: "Perfect for games, architecture, VR experiences, and more",
        icon: "🎮"
      },
      {
        title: "Creative Freedom",
        description: "Transform any vision into reality with unlimited possibilities",
        icon: "💡"
      },
      {
        title: "Professional Quality",
        description: "Industry-standard results that meet professional requirements",
        icon: "⭐"
      }
    ],
    technologies: [
      "Artificial Intelligence",
      "3D Modeling",
      "Machine Learning",
      "Computer Vision",
      "Real-time Rendering",
      "Cloud Computing",
      "Neural Networks",
      "Digital Art Creation"
    ],
    useCases: [
      "Game Development",
      "Architecture Visualization",
      "VR/AR Experiences", 
      "Product Design",
      "Animation & Film",
      "Educational Content"
    ]
  };

  return (
    <div className="vorverse-banner" style={{ '--background-image': `url(${Gear5Image})` } as React.CSSProperties}>
      {/* Header Section */}
      <div className="vorverse-header-section">
        <button className="back-button" onClick={handleBackToHome}>
          ← Back to Home
        </button>
        <div className="header-content">
          <h1 data-content="">VoxelVerse</h1>
          <h2 className="project-subtitle">{vortexVerseData.subtitle}</h2>
          <button className="visit-website-btn" onClick={handleVisitWebsite}>
            🚀 Visit Live Website
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="vorverse-content-section">
        <div className="vorverse-container">
          
          {/* Project Description */}
          <div className="description-section">
            <div className="description-card">
              <div className="card-header">
                <div className="card-icon">🌟</div>
                <h3 className="card-title">About VoxelVerse</h3>
              </div>
              <p className="description-text">{vortexVerseData.description}</p>
              <div className="cta-section">
                <p className="cta-text">{vortexVerseData.callToAction}</p>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="features-section">
            <h3 className="section-title">Key Features</h3>
            <div className="features-grid">
              {vortexVerseData.features.map((feature, featureIndex) => (
                <div 
                  key={featureIndex} 
                  className="feature-card"
                  style={{ '--feature-delay': `${featureIndex * 0.1}s` } as React.CSSProperties}
                >
                  <div className="feature-icon">{feature.icon}</div>
                  <h4 className="feature-title">{feature.title}</h4>
                  <p className="feature-description">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <div className="technologies-section">
            <h3 className="section-title">Technologies & AI</h3>
            <div className="technologies-grid">
              {vortexVerseData.technologies.map((tech, techIndex) => (
                <div 
                  key={techIndex} 
                  className="tech-tag"
                  style={{ '--tech-delay': `${techIndex * 0.1}s` } as React.CSSProperties}
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div className="usecases-section">
            <h3 className="section-title">Perfect For</h3>
            <div className="usecases-grid">
              {vortexVerseData.useCases.map((useCase, useCaseIndex) => (
                <div 
                  key={useCaseIndex} 
                  className="usecase-item"
                  style={{ '--usecase-delay': `${useCaseIndex * 0.1}s` } as React.CSSProperties}
                >
                  <div className="usecase-bullet">▶</div>
                  <span className="usecase-text">{useCase}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="final-cta-section">
            <div className="cta-card">
              <h3 className="cta-title">Ready to Transform Your Ideas?</h3>
              <p className="cta-description">Experience the future of 3D creation with VoxelVerse</p>
              <button className="cta-button" onClick={handleVisitWebsite}>
                Launch VoxelVerse →
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Footer Section */}
      <div className="vorverse-footer-section">
        <p>Revolutionizing 3D creation through AI-powered technology • Empowering creators worldwide</p>
      </div>

      <div className="vorverse-model"></div>
    </div>
  );
};

export default VorVerse;