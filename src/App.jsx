import { useState } from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import PageLoader from './components/layout/PageLoader';
import SmoothScroll from './components/layout/SmoothScroll';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CustomCursor from './components/ui/CustomCursor';
import NoiseOverlay from './components/ui/NoiseOverlay';

import Hero from './components/sections/Hero';
import IntroStatement from './components/sections/IntroStatement';
import Marquee from './components/sections/Marquee';
import SelectedWork from './components/sections/SelectedWork';
import About from './components/sections/About';
import Achievements from './components/sections/Achievements';
import SkillUniverse from './components/sections/SkillUniverse';
import Certificates from './components/sections/Certificates';
import CurrentlyBuilding from './components/sections/CurrentlyBuilding';
import Contact from './components/sections/Contact';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <HelmetProvider>
      <Helmet>
        {/* SEO Header Data */}
        <title>Priyanshu Singh Parmar | Frontend Developer Portfolio</title>
        <meta 
          name="description" 
          content="Portfolio of Priyanshu Singh Parmar, a Frontend Developer and AI & Data Science student building interactive web experiences with React, JavaScript, modern UI systems, and creative motion." 
        />
        <html lang="en" />
      </Helmet>

      {/* Global Canvas overlays */}
      <NoiseOverlay />
      <CustomCursor />

      {/* Interactive preloader */}
      <PageLoader onComplete={() => setLoading(false)} />

      {/* Smooth scroll container */}
      <SmoothScroll>
        <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          <Navbar />
          <main>
            <Hero />
            <IntroStatement />
            <Marquee />
            <SelectedWork />
            <About />
            <Achievements />
            <SkillUniverse />
            <Certificates />
            <CurrentlyBuilding />
            <Contact />
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </HelmetProvider>
  );
}

export default App;
