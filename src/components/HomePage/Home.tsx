import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home_dec.css';
import Gear5Image from './Gear5-enh.png';
import AdgSliderImage from './Adg-image.jpeg';
import VoxelVerseSliderImage from './VoxelVerse-logo3.png';
import OtherProjectsSliderImage from './otherProjects2.jpeg';

const Home: React.FC = () => {
  const navigate = useNavigate();
  
  const images = [
    { src: "https://tse1.mm.bing.net/th/id/OIP.DWznkLa9QotikxocM7EqnAHaD6?pid=Api&P=0&h=220", name: "Education" },
    { src: "https://tse4.mm.bing.net/th/id/OIP.yHk8SIFD3CpN3_SvQb6ttgHaE8?pid=Api&P=0&h=220", name: "Certifications" },
    { src: "https://tse3.mm.bing.net/th/id/OIP.RCLrZo2gcPBsWcJ2ciYoBgHaE8?pid=Api&P=0&h=220", name: "Skills" },
    { src: "https://tse4.mm.bing.net/th/id/OIP.EIL5K_Xkk_gchSJG810twQHaFS?pid=Api&P=0&h=220", name: "Ubani" },
    { src: VoxelVerseSliderImage, name: "VoxelVerse" },
    { src: AdgSliderImage, name: "ADG" },
    { src: OtherProjectsSliderImage, name: "Other projects" },
    { src: "https://tse4.mm.bing.net/th/id/OIP.YW3xBedvaF1CNWgcVI7o-wHaEH?pid=Api&P=0&h=220", name: "Work Experience" }
  ];

  const quantity = images.length;
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [currentRotation, setCurrentRotation] = useState(0);
  const [lastMouseX, setLastMouseX] = useState(0);
  const [hoveredImageName, setHoveredImageName] = useState<string | null>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsDragging(false);
    setHoveredImageName(null);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastMouseX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const deltaX = e.clientX - lastMouseX;
      const rotationSpeed = 0.5;
      setCurrentRotation(prev => prev + (deltaX * rotationSpeed));
      setLastMouseX(e.clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleImageMouseEnter = (imageName: string) => {
    setHoveredImageName(imageName);
  };

  const handleImageMouseLeave = () => {
    setHoveredImageName(null);
  };

  const handleImageClick = (imageName: string, e: React.MouseEvent) => {
    // Prevent click if dragging
    if (isDragging) {
      e.preventDefault();
      return;
    }
    
    // Navigate based on image name
    switch (imageName) {
      case "Education":
        navigate('/education');
        break;
      case "Certifications":
        navigate('/certifications');
        break;
      case "Skills":
        navigate('/skills');
        break;
      case "Ubani":
        navigate('/ubani');
        break;
      case "VoxelVerse":
        navigate('/voxelverse');
        break;
      case "ADG":
        navigate('/adg');
        break;
      case "Other projects":
        navigate('/others');
        break;
      case "Work Experience":
        navigate('/work');
        break;
      default:
        console.log(`${imageName} clicked`);
    }
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener('mouseup', handleGlobalMouseUp);
    return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <div className="banner" style={{ '--background-image': `url(${Gear5Image})` } as React.CSSProperties}>
      {/* Header Section */}
      <div className="header-section">
        <h1 data-content="">Welcome to Makumba Verse</h1>
      </div>

      {/* Slider Section */}
      <div className="slider-section">
        <div 
          className={`slider ${isHovered ? 'hovered' : ''} ${isDragging ? 'dragging' : ''}`}
          style={{
            '--quantity': quantity,
            '--current-rotation': `${currentRotation}deg`
          } as React.CSSProperties}
          ref={sliderRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {images.map((image, index) => (
            <div
              key={index}
              className="item"
              style={{ '--position': index + 1 } as React.CSSProperties}
              onMouseEnter={() => handleImageMouseEnter(image.name)}
              onMouseLeave={handleImageMouseLeave}
              onClick={(e) => handleImageClick(image.name, e)}
            >
              <img src={image.src} alt={`${image.name}-${index + 1}`} style={{ cursor: 'pointer' }} />
            </div>
          ))}
        </div>
        
        {/* Image name display box */}
        {hoveredImageName && (
          <div className="image-name-box">
            {hoveredImageName}
          </div>
        )}
      </div>

      {/* Paragraph Section */}
      <div className="paragraph-section">
        <div className="paragraph-box">
          <p>Explore my creative work, discover my experience, and see what I can bring to your next project.</p>
        </div>
      </div>

      <div className="model"></div>
    </div>
  );
};

export default Home;