import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Education_dec.css';
import Gear5Image from './Gear5-enh.png';

const Education: React.FC = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  const educationData = {
    university: "Columbia University",
    programs: [
      {
        degree: "Computer Science",
        courses: [
          "Python",
          "Java", 
          "Multivariable Calculus",
          "Data Structures",
          "Advanced Programming",
          "Fundamentals of Computer Systems",
          "Machine Learning",
          "Discrete Mathematics",
          "Linear Algebra"
        ]
      },
      {
        degree: "Applied Mathematics",
        courses: [
          "Probability Theory",
          "Calculus I",
          "Calculus II",
          "Calc-based intro to Statistics"
        ]
      }
    ]
  };

  return (
    <div className="education-banner" style={{ '--background-image': `url(${Gear5Image})` } as React.CSSProperties}>
      {/* Header Section */}
      <div className="education-header-section">
        <button className="back-button" onClick={handleBackToHome}>
          ← Back to Home
        </button>
        <h1 data-content="">Education</h1>
      </div>

      {/* Content Section */}
      <div className="education-content-section">
        <div className="university-container">
          <h2 className="university-name">{educationData.university}</h2>
          
          <div className="programs-container">
            {educationData.programs.map((program, programIndex) => (
              <div key={programIndex} className="program-card">
                <h3 className="degree-title">{program.degree}</h3>
                <div className="courses-grid">
                  {program.courses.map((course, courseIndex) => (
                    <div 
                      key={courseIndex} 
                      className="course-item"
                      style={{ '--delay': `${courseIndex * 0.1}s` } as React.CSSProperties}
                    >
                      {course}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="education-footer-section">
        <p>Building a strong foundation in computer science and mathematics</p>
      </div>

      <div className="education-model"></div>
    </div>
  );
};

export default Education;