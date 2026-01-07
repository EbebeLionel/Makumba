import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/HomePage/Home';
import Education from './components/HomePage/EducationPage/Education';
import Certifications from './components/HomePage/CertificationsPage/Certifications';
import Skills from './components/HomePage/SkillsPage/Skills';
import Others from './components/OthersPage/Others';
import Work from './components/WorkPage/Work';
import Adg from './components/AdgPage/Adg';
import VorVerse from './components/VoxelVersePage/VorVerse';
import Ubani from './components/UbaniPage/Ubani';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<Education />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/others" element={<Others />} />
          <Route path="/work" element={<Work />} />
          <Route path="/adg" element={<Adg />} />
          <Route path="/voxelverse" element={<VorVerse />} />
          <Route path="/ubani" element={<Ubani />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
