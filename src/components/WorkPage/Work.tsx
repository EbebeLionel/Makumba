import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Work_dec.css';
import Gear5Image from './Gear5-enh.png';

const Work: React.FC = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  const workExperienceData = {
    title: "Professional Work Experience",
    positions: [
      {
        company: "Columbia University Housing",
        position: "Operations Assistant",
        icon: "🏢",
        responsibilities: [
          "Conducted detailed evaluations of housing infrastructure and produced comprehensive reports",
          "Provided conflict resolution services to residents."
        ]
      },
      {
        company: "Columbia Scholastic Press Association",
        position: "Redshirt Assistant",
        icon: "📰",
        responsibilities: [
          "Ushered high school students aspiring to get admission into Columbia University into conference hall",
          "Managed and monitored number of highs school students entering conference hall",
          "Ensured projectors and speakers in conference halls were fully operational for a full experience"
        ]
      },
      {
        company: "Fun Opportunities Abroad",
        position: "Tour Guide",
        icon: "🌏",
        responsibilities: [
          "Proactively and enthusiastically led a group of Japanese high school students on a guided tour of the NYU campus, fostering active engagement and participation throughout the experience."
        ]
      },
      {
        company: "Open Dreams",
        position: "Program Facilitator",
        icon: "🎯",
        responsibilities: [
          "Contributed in achieving scholarship acquisition for about 7 students through one-on-one tutoring and resource provision, resulting in 7 fully funded admissions over 6 months.",
          "Expanded organization's applications in North West Cameroon by 10% (20 new applicants) over 3 months through targeted advertising campaigns and frequent talks highlighting the benefits and achievements of the organization.",
          "Inculcated participants with a growth mindset and a desire to attain their full potential"
        ]
      },
      {
        company: "Storage Scholars",
        position: "Mover",
        icon: "📦",
        responsibilities: [
          "Efficiently managed and delivered over 100 pieces of luggage in 2 weeks with 100% accuracy and zero damage, enhancing company reputation and ensuring customer satisfaction.",
          "Maintained 100% customer satisfaction rate from over 300 customers, as measured by post-service surveys, strengthening company reputation through exceptional service and communication."
        ]
      }
    ]
  };

  return (
    <div className="work-banner" style={{ '--background-image': `url(${Gear5Image})` } as React.CSSProperties}>
      {/* Header Section */}
      <div className="work-header-section">
        <button className="back-button" onClick={handleBackToHome}>
          ← Back to Home
        </button>
        <h1 data-content="">Work Experience</h1>
      </div>

      {/* Content Section */}
      <div className="work-content-section">
        <div className="work-container">
          <h2 className="work-title">{workExperienceData.title}</h2>
          
          <div className="positions-container">
            {workExperienceData.positions.map((position, positionIndex) => (
              <div 
                key={positionIndex} 
                className="position-card"
                style={{ '--position-delay': `${positionIndex * 0.2}s` } as React.CSSProperties}
              >
                <div className="position-header">
                  <div className="company-info">
                    <div className="position-icon">{position.icon}</div>
                    <div className="company-details">
                      <h3 className="company-name">{position.company}</h3>
                      <h4 className="position-title">{position.position}</h4>
                    </div>
                  </div>
                  <div className="experience-badge">
                    <div className="badge-icon">💼</div>
                  </div>
                </div>
                
                <div className="responsibilities-container">
                  <h5 className="responsibilities-title">Key Responsibilities:</h5>
                  <div className="responsibilities-list">
                    {position.responsibilities.map((responsibility, respIndex) => (
                      <div 
                        key={respIndex} 
                        className="responsibility-item"
                        style={{ '--resp-delay': `${respIndex * 0.1}s` } as React.CSSProperties}
                      >
                        <div className="responsibility-bullet">•</div>
                        <span className="responsibility-text">{responsibility}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="work-footer-section">
        <p>Building valuable experience across diverse industries and developing strong professional skills</p>
      </div>

      <div className="work-model"></div>
    </div>
  );
};

export default Work;