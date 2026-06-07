import React, { useState, useEffect } from 'react';

// Import Custom CSS for components
import './components/Navbar.css';
import './components/Hero.css';
import './components/About.css';
import './components/Events.css';
import './components/Gallery.css';
import './components/RoadmapPromo.css';
import './components/Footer.css';

// Import Sections
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Gallery from './components/Gallery';
import RoadmapPromo from './components/RoadmapPromo';
import Footer from './components/Footer';

function App() {
  // Theme state: Default theme is Light Mode
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const cached = localStorage.getItem('theme-preference');
    if (cached) {
      return cached === 'dark';
    }
    // Default is light (false)
    return false;
  });

  // Apply class on theme state update
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme-preference', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme-preference', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <>
      {/* Navigation Bar */}
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

      {/* Main Sections */}
      <main style={{ flexGrow: 1 }}>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Events Section */}
        <Events />

        {/* Community Gallery Section */}
        <Gallery />

        {/* Cloud Promotion Section */}
        <RoadmapPromo />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
