import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Skills_dec.css';
import Gear5Image from './Gear5-enh.png';

const Skills: React.FC = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  const skillsData = {
    title: "Technical & Professional Skills",
    categories: [
      {
        category: "Web Development",
        icon: "💻",
        skills: [
          "UI/UX Design",
          "Front-end Engineering",
          "Back-end Engineering",
          "HTML/CSS",
          "React",
          "Typescript",
          "SQL",
          "Databases",
          "Vue",
          "Node.js",
          "Redux.js",
          "Firebase"
        ]
      },
      {
        category: "Programming",
        icon: "⚡",
        skills: [
          "Python",
          "Java",
          "Flutter",
          "Javascript(Typescript)",
          "Web analytics",
          "C#",
          "C++",
          "Web design"
        ]
      },
      {
        category: "Technical/Social",
        icon: "🎯",
        skills: [
          "Strategic thinking",
          "Problem solving",
          "IT",
          "Oral and written communication",
          "Attention to detail",
          "Customer service"
        ]
      },
      {
        category: "Languages",
        icon: "🌍",
        skills: [
          "English",
          "French"
        ]
      }
    ]
  };

  return (
    <div className="skills-banner" style={{ '--background-image': `url(${Gear5Image})` } as React.CSSProperties}>
      {/* Header Section */}
      <div className="skills-header-section">
        <button className="back-button" onClick={handleBackToHome}>
          ← Back to Home
        </button>
        <h1 data-content="">Skills</h1>
      </div>

      {/* Content Section */}
      <div className="skills-content-section">
        <div className="skills-container">
          <h2 className="skills-title">{skillsData.title}</h2>
          
          <div className="categories-container">
            {skillsData.categories.map((category, categoryIndex) => (
              <div 
                key={categoryIndex} 
                className="category-card"
                style={{ '--category-delay': `${categoryIndex * 0.2}s` } as React.CSSProperties}
              >
                <div className="category-header">
                  <div className="category-icon">{category.icon}</div>
                  <h3 className="category-title">{category.category}</h3>
                  <div className="skills-count">{category.skills.length} Skills</div>
                </div>
                
                <div className="skills-grid">
                  {category.skills.map((skill, skillIndex) => (
                    <div 
                      key={skillIndex} 
                      className="skill-item"
                      style={{ '--skill-delay': `${(categoryIndex * 0.3) + (skillIndex * 0.1)}s` } as React.CSSProperties}
                    >
                      <div className="skill-content">
                        <span className="skill-name">{skill}</span>
                        <div className="skill-indicator">
                          <div className="skill-level"></div>
                        </div>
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
      <div className="skills-footer-section">
        <p>Continuously developing and refining technical expertise across multiple domains</p>
      </div>

      <div className="skills-model"></div>
    </div>
  );
};

export default Skills;