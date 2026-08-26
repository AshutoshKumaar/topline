import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import JoinUsModal from './components/JoinUsModal';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedService, setSelectedService] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isJoinUsModalOpen, setIsJoinUsModalOpen] = useState(false);

  // Scroll to top whenever activePage changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activePage]);

  const handleJoinUs = () => {
    setIsJoinUsModalOpen(true);
  };

  return (
    <div className="bg-navy-950 text-concrete-100 min-h-screen font-sans selection:bg-amber-500 selection:text-navy-950 flex flex-col justify-between">
      {/* Sticky Navigation Bar */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onJoinUsClick={handleJoinUs}
      />

      {/* Main Active Page Content */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <Home
            setActivePage={setActivePage}
            setSelectedService={setSelectedService}
            setSelectedProject={setSelectedProject}
            onJoinUsClick={handleJoinUs}
          />
        )}

        {activePage === 'about' && (
          <About
            setActivePage={setActivePage}
            onJoinUsClick={handleJoinUs}
          />
        )}

        {activePage === 'services' && (
          <Services
            setActivePage={setActivePage}
            selectedService={selectedService}
            onJoinUsClick={handleJoinUs}
          />
        )}

        {activePage === 'projects' && (
          <Projects
            setActivePage={setActivePage}
            selectedProject={selectedProject}
            onJoinUsClick={handleJoinUs}
          />
        )}

        {activePage === 'contact' && (
          <Contact onJoinUsClick={handleJoinUs} />
        )}
      </main>

      {/* Join Us Interactive Popup Modal */}
      <JoinUsModal
        isOpen={isJoinUsModalOpen}
        onClose={() => setIsJoinUsModalOpen(false)}
      />

      {/* Premium Footer */}
      <Footer setActivePage={setActivePage} onJoinUsClick={handleJoinUs} />
    </div>
  );
}
