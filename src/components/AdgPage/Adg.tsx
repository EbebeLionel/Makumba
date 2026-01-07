import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Adg_dec.css';
import Gear5Image from './Gear5-enh.png';

const Adg: React.FC = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleVisitWebsite = () => {
    window.open('https://adg-columbia.web.app/', '_blank');
  };

  const adgData = {
    title: "African Development Group",
    subtitle: "Empowering Youth for Africa's Future",
    sections: [
      {
        title: "About ADG",
        icon: "🌍",
        content: "ADG is a dynamic group of passionate youths dedicated to educating people and creating awareness about the various ways we can adopt to better the African continent. Founded in 2019, we believe that meaningful change begins with education and informed action. Our organization serves as a platform for young voices committed to addressing the political and socioeconomic challenges facing Africa today. Through engaging discussions, educational initiatives, and community outreach, we work to empower individuals with the knowledge and tools necessary to contribute to positive transformation across the continent. We are not afraid to call out corruption and advocate for transparency, accountability, and good governance in all sectors of society."
      },
      {
        title: "Our Mission",
        icon: "🎯",
        content: "To empower and educate young people about Africa's potential while fostering critical thinking and active citizenship. We strive to create a generation of informed leaders who are equipped with the knowledge, passion, and determination to drive sustainable development across the African continent. Through educational programs, awareness campaigns, and advocacy initiatives, we aim to bridge the gap between knowledge and action, inspiring youth to become catalysts for positive change in their communities and beyond. Our mission is to cultivate a culture of transparency, accountability, and ethical leadership that will shape Africa's future."
      }
    ],
    coreValues: [
      {
        value: "Education",
        description: "Knowledge as the foundation for meaningful change",
        icon: "📚"
      },
      {
        value: "Transparency",
        description: "Promoting open and accountable governance",
        icon: "💎"
      },
      {
        value: "Youth Empowerment",
        description: "Fostering the next generation of African leaders",
        icon: "👥"
      },
      {
        value: "Critical Thinking",
        description: "Encouraging informed analysis and decision-making",
        icon: "🧠"
      },
      {
        value: "Community Impact",
        description: "Creating positive change at the grassroots level",
        icon: "🤝"
      },
      {
        value: "Ethical Leadership",
        description: "Setting standards for integrity and good governance",
        icon: "⭐"
      }
    ],
    keyAreas: [
      "Political Awareness",
      "Socioeconomic Development",
      "Anti-Corruption Advocacy",
      "Youth Leadership Development",
      "Community Engagement",
      "Sustainable Development Goals"
    ]
  };

  return (
    <div className="adg-banner" style={{ '--background-image': `url(${Gear5Image})` } as React.CSSProperties}>
      {/* Header Section */}
      <div className="adg-header-section">
        <button className="back-button" onClick={handleBackToHome}>
          ← Back to Home
        </button>
        <div className="header-content">
          <h1 data-content="">ADG</h1>
          <h2 className="organization-title">{adgData.title}</h2>
          <p className="organization-subtitle">{adgData.subtitle}</p>
          <button className="visit-website-btn" onClick={handleVisitWebsite}>
            🌍 Visit ADG Website
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="adg-content-section">
        <div className="adg-container">
          
          {/* Main Sections */}
          <div className="main-sections">
            {adgData.sections.map((section, sectionIndex) => (
              <div 
                key={sectionIndex} 
                className="section-card"
                style={{ '--section-delay': `${sectionIndex * 0.3}s` } as React.CSSProperties}
              >
                <div className="section-header">
                  <div className="section-icon">{section.icon}</div>
                  <h3 className="section-title">{section.title}</h3>
                </div>
                <p className="section-content">{section.content}</p>
              </div>
            ))}
          </div>

          {/* Core Values */}
          <div className="values-section">
            <h3 className="values-title">Our Core Values</h3>
            <div className="values-grid">
              {adgData.coreValues.map((value, valueIndex) => (
                <div 
                  key={valueIndex} 
                  className="value-card"
                  style={{ '--value-delay': `${valueIndex * 0.1}s` } as React.CSSProperties}
                >
                  <div className="value-icon">{value.icon}</div>
                  <h4 className="value-name">{value.value}</h4>
                  <p className="value-description">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Areas */}
          <div className="areas-section">
            <h3 className="areas-title">Key Focus Areas</h3>
            <div className="areas-grid">
              {adgData.keyAreas.map((area, areaIndex) => (
                <div 
                  key={areaIndex} 
                  className="area-tag"
                  style={{ '--area-delay': `${areaIndex * 0.1}s` } as React.CSSProperties}
                >
                  {area}
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="final-cta-section">
            <div className="cta-card">
              <h3 className="cta-title">Join the Movement</h3>
              <p className="cta-description">Be part of the change Africa needs. Connect with ADG and contribute to building a better future for the continent.</p>
              <button className="cta-button" onClick={handleVisitWebsite}>
                Explore ADG →
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Footer Section */}
      <div className="adg-footer-section">
        <p>Founded in 2019 • Dedicated to empowering African youth and fostering positive change across the continent</p>
      </div>

      <div className="adg-model"></div>
    </div>
  );
};

export default Adg;