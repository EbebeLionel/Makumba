import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Others_dec.css';
import Gear5Image from './Gear5-enh.png';

const Others: React.FC = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  const projectsData = {
    title: "Other Creative Projects",
    categories: [
      {
        category: "Web Applications",
        icon: "🌐",
        projects: [
          {
            name: "Music Player",
            description: "Designed and implemented a sleek and intuitive music player application, leveraging JavaScript, HTML, and CSS to deliver a seamless user experience.",
            technologies: ["JavaScript", "HTML", "CSS"]
          },
          {
            name: "Pokemon Search App",
            description: "Developed a pokemon search app that provides a breakdown of the physical and attack statistics of the pokemon under scrutiny",
            technologies: ["JavaScript", "API Integration", "CSS"]
          },
          {
            name: "Random Background Color Changer",
            description: "Engineered a dynamic random background color changer using JavaScript, HTML, and CSS",
            technologies: ["JavaScript", "HTML", "CSS"]
          },
          {
            name: "Customer Register Project",
            description: "Developed a precise customer register that can have real life applications using JavaScript, React, and CSS",
            technologies: ["JavaScript", "React", "CSS"]
          }
        ]
      },
      {
        category: "Game Development",
        icon: "🎮",
        projects: [
          {
            name: "Role Playing Game",
            description: "Made a comprehensive role playing game using JavaScript, HTML, and CSS",
            technologies: ["JavaScript", "HTML", "CSS", "Game Logic"]
          },
          {
            name: "Platformer Game",
            description: "Engineered a simple platformer game with floating platforms and checkpoints using JavaScript, CSS, and HTML",
            technologies: ["JavaScript", "CSS", "HTML", "Physics Engine"]
          }
        ]
      },
      {
        category: "Data Analysis & Simulation",
        icon: "📊",
        projects: [
          {
            name: "Infectious Disease Simulator",
            description: "Engineered a Python-based infectious disease simulator modeling infectious diseases spread such as COVID-19 spread, incorporating SIR model and real-time data visualization.",
            technologies: ["Python", "SIR Model", "Data Visualization", "Real-time Analytics"]
          },
          {
            name: "Air Pollution Analyzer",
            description: "Developed a Python application to analyze and display real-time air pollution data for New York City areas based on zip code input, utilizing information from NYC Open Data's raw data on Air pollution",
            technologies: ["Python", "NYC Open Data API", "Data Analysis", "Real-time Processing"]
          }
        ]
      }
    ]
  };

  return (
    <div className="others-banner" style={{ '--background-image': `url(${Gear5Image})` } as React.CSSProperties}>
      {/* Header Section */}
      <div className="others-header-section">
        <button className="back-button" onClick={handleBackToHome}>
          ← Back to Home
        </button>
        <h1 data-content="">Other Projects</h1>
      </div>

      {/* Content Section */}
      <div className="others-content-section">
        <div className="others-container">
          <h2 className="others-title">{projectsData.title}</h2>
          
          <div className="categories-container">
            {projectsData.categories.map((category, categoryIndex) => (
              <div 
                key={categoryIndex} 
                className="category-section"
                style={{ '--category-delay': `${categoryIndex * 0.2}s` } as React.CSSProperties}
              >
                <div className="category-header">
                  <div className="category-icon">{category.icon}</div>
                  <h3 className="category-title">{category.category}</h3>
                  <div className="projects-count">{category.projects.length} Projects</div>
                </div>
                
                <div className="projects-grid">
                  {category.projects.map((project, projectIndex) => (
                    <div 
                      key={projectIndex} 
                      className="project-card"
                      style={{ '--project-delay': `${(categoryIndex * 0.3) + (projectIndex * 0.2)}s` } as React.CSSProperties}
                    >
                      <div className="project-content">
                        <h4 className="project-name">{project.name}</h4>
                        <p className="project-description">{project.description}</p>
                        
                        <div className="technologies-container">
                          <h5 className="technologies-title">Technologies Used:</h5>
                          <div className="technologies-grid">
                            {project.technologies.map((tech, techIndex) => (
                              <span 
                                key={techIndex} 
                                className="tech-tag"
                                style={{ '--tech-delay': `${techIndex * 0.1}s` } as React.CSSProperties}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="project-badge">
                        <div className="badge-icon">⚡</div>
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
      <div className="others-footer-section">
        <p>Exploring creativity through diverse projects spanning web development, gaming, and data analysis</p>
      </div>

      <div className="others-model"></div>
    </div>
  );
};

export default Others;