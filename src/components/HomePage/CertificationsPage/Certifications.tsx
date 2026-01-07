import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Certifications_dec.css';
import Gear5Image from './Gear5-enh.png';

const Certifications: React.FC = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  const certificationsData = {
    title: "Professional Certifications",
    categories: [
      {
        category: "Web Development",
        certifications: [
          {
            name: "Responsive Web Design",
            description: "Advanced techniques for creating responsive, mobile-first web applications",
            skills: ["CSS Grid", "Flexbox", "Media Queries", "Mobile-First Design"]
          },
          {
            name: "Frontend Development Libraries",
            description: "Modern frontend frameworks and libraries for building interactive UIs",
            skills: ["React", "Redux", "jQuery", "Bootstrap", "Sass"]
          }
        ]
      },
      {
        category: "Computer Science & Data",
        certifications: [
          {
            name: "Data Structures and Algorithms",
            description: "Comprehensive understanding of fundamental CS concepts and problem-solving",
            skills: ["Arrays", "Linked Lists", "Trees", "Graphs", "Sorting", "Searching"]
          },
          {
            name: "Data Visualization",
            description: "Creating compelling visual representations of complex data sets",
            skills: ["D3.js", "Chart.js", "Matplotlib", "Tableau", "Statistical Analysis"]
          }
        ]
      }
    ]
  };

  return (
    <div className="certifications-banner" style={{ '--background-image': `url(${Gear5Image})` } as React.CSSProperties}>
      {/* Header Section */}
      <div className="certifications-header-section">
        <button className="back-button" onClick={handleBackToHome}>
          ← Back to Home
        </button>
        <h1 data-content="">Certifications</h1>
      </div>

      {/* Content Section */}
      <div className="certifications-content-section">
        <div className="certifications-container">
          <h2 className="certifications-title">{certificationsData.title}</h2>
          
          <div className="categories-container">
            {certificationsData.categories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="category-section">
                <h3 className="category-title">{category.category}</h3>
                
                <div className="certifications-grid">
                  {category.certifications.map((cert, certIndex) => (
                    <div 
                      key={certIndex} 
                      className="certification-card"
                      style={{ '--delay': `${(categoryIndex * 2 + certIndex) * 0.2}s` } as React.CSSProperties}
                    >
                      <div className="certification-content">
                        <h4 className="certification-name">{cert.name}</h4>
                        <p className="certification-description">{cert.description}</p>
                        
                        <div className="skills-container">
                          <h5 className="skills-title">Key Skills:</h5>
                          <div className="skills-grid">
                            {cert.skills.map((skill, skillIndex) => (
                              <span 
                                key={skillIndex} 
                                className="skill-tag"
                                style={{ '--skill-delay': `${skillIndex * 0.1}s` } as React.CSSProperties}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="certification-badge">
                        <div className="badge-icon">🏆</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="certifications-footer-section">
        <p>Continuously expanding knowledge through professional development and certification</p>
      </div>

      <div className="certifications-model"></div>
    </div>
  );
};

export default Certifications;