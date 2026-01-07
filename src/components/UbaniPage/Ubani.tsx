import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Ubani_dec.css';

const Ubani: React.FC = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleViewCode = () => {
    window.open('https://github.com/EbebeLionel/StayNovaWebsite/tree/main/my-real-estate-app', '_blank');
  };

  const ubaniData = {
    title: "Ubani",
    subtitle: "Connecting Property Owners & Seekers in Cameroon",
    description: "Developed an Airbnb-style real estate platform to directly connect property owners and seekers in Cameroon, eliminating third-party agents. Implemented Google Maps integration for seamless property location, enhancing the user experience. Engineered a secure and transparent system to combat fraudulent and extortionary practices, ensuring fair transactions.",
    keyFeatures: [
      {
        title: "Direct Connection",
        description: "Eliminates third-party agents, connecting property owners and seekers directly",
        icon: "🤝"
      },
      {
        title: "Google Maps Integration",
        description: "Seamless property location discovery with interactive mapping",
        icon: "🗺️"
      },
      {
        title: "Secure Transactions",
        description: "Engineered system to combat fraud and ensure transparent dealings",
        icon: "🔒"
      },
      {
        title: "User-Centric Design",
        description: "Enhanced user experience with intuitive interface and navigation",
        icon: "👤"
      },
      {
        title: "Fair Pricing",
        description: "Transparent pricing without hidden fees from intermediaries",
        icon: "💰"
      },
      {
        title: "Local Focus",
        description: "Specifically designed for the Cameroonian real estate market",
        icon: "🏠"
      }
    ],
    technologies: [
      "React",
      "Google Maps API",
      "JavaScript",
      "CSS",
      "Real Estate Platform",
      "Location Services",
      "Secure Authentication",
      "Payment Integration"
    ],
    problemsSolved: [
      "Third-party Agent Elimination",
      "Fraudulent Practice Prevention",
      "Transparent Transactions",
      "Direct Owner-Seeker Communication",
      "Location-based Property Discovery",
      "Fair Market Pricing"
    ],
    benefits: [
      {
        title: "For Property Owners",
        points: [
          "Direct control over listings",
          "No agent commissions",
          "Transparent communication",
          "Secure payment processing"
        ]
      },
      {
        title: "For Property Seekers",
        points: [
          "Direct access to owners",
          "Real property locations",
          "Fair pricing transparency",
          "Fraud protection measures"
        ]
      }
    ]
  };

  return (
    <div className="ubani-banner">
      {/* Header Section */}
      <div className="ubani-header-section">
        <button className="back-button" onClick={handleBackToHome}>
          ← Back to Home
        </button>
        <div className="header-content">
          <h1 data-content="">Ubani</h1>
          <h2 className="project-subtitle">{ubaniData.subtitle}</h2>
          <button className="view-code-btn" onClick={handleViewCode}>
            💻 View Source Code
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="ubani-content-section">
        <div className="ubani-container">
          
          {/* Project Description */}
          <div className="description-section">
            <div className="description-card">
              <div className="card-header">
                <div className="card-icon">🏘️</div>
                <h3 className="card-title">About Ubani Platform</h3>
              </div>
              <p className="description-text">{ubaniData.description}</p>
            </div>
          </div>

          {/* Key Features Section */}
          <div className="features-section">
            <h3 className="section-title">Key Features</h3>
            <div className="features-grid">
              {ubaniData.keyFeatures.map((feature, featureIndex) => (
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

          {/* Benefits Section */}
          <div className="benefits-section">
            <h3 className="section-title">Platform Benefits</h3>
            <div className="benefits-grid">
              {ubaniData.benefits.map((benefit, benefitIndex) => (
                <div 
                  key={benefitIndex} 
                  className="benefit-card"
                  style={{ '--benefit-delay': `${benefitIndex * 0.3}s` } as React.CSSProperties}
                >
                  <div className="benefit-header">
                    <div className="benefit-icon">{benefitIndex === 0 ? '🏡' : '🔍'}</div>
                    <h4 className="benefit-title">{benefit.title}</h4>
                  </div>
                  <div className="benefit-points">
                    {benefit.points.map((point, pointIndex) => (
                      <div 
                        key={pointIndex} 
                        className="benefit-point"
                        style={{ '--point-delay': `${pointIndex * 0.1}s` } as React.CSSProperties}
                      >
                        <div className="point-bullet">✓</div>
                        <span className="point-text">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <div className="technologies-section">
            <h3 className="section-title">Technologies & Tools</h3>
            <div className="technologies-grid">
              {ubaniData.technologies.map((tech, techIndex) => (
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

          {/* Problems Solved */}
          <div className="problems-section">
            <h3 className="section-title">Problems Solved</h3>
            <div className="problems-grid">
              {ubaniData.problemsSolved.map((problem, problemIndex) => (
                <div 
                  key={problemIndex} 
                  className="problem-item"
                  style={{ '--problem-delay': `${problemIndex * 0.1}s` } as React.CSSProperties}
                >
                  <div className="problem-icon">⚡</div>
                  <span className="problem-text">{problem}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Impact Statement */}
          <div className="impact-section">
            <div className="impact-card">
              <h3 className="impact-title">Transforming Real Estate in Cameroon</h3>
              <p className="impact-description">
                Ubani revolutionizes the property market by creating a direct, secure, and transparent 
                connection between property owners and seekers, eliminating the need for costly 
                intermediaries and reducing fraudulent practices in the Cameroonian real estate sector.
              </p>
            </div>
          </div>

          {/* Final CTA */}
          <div className="final-cta-section">
            <div className="cta-card">
              <h3 className="cta-title">Explore the Code</h3>
              <p className="cta-description">
                Discover the technical implementation behind Ubani's innovative real estate platform
              </p>
              <button className="cta-button" onClick={handleViewCode}>
                View GitHub Repository →
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Footer Section */}
      <div className="ubani-footer-section">
        <p>Revolutionizing real estate transactions in Cameroon • Building trust through transparency and technology</p>
      </div>

      <div className="ubani-model"></div>
    </div>
  );
};

export default Ubani;