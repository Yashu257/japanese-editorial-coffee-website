import { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Calendar from './components/Calendar';
import Menu from './components/Menu';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Instagram from './components/Instagram';
import Location from './components/Location';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import GrainOverlay from './components/GrainOverlay';

export type Language = 'ja' | 'en';

export default function App() {
  const [language, setLanguage] = useState<Language>('ja');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ja' ? 'en' : 'ja');
  };

  return (
    <div className="relative bg-[#f5f1eb] overflow-x-hidden">
      <GrainOverlay />
      <Navbar language={language} onToggleLanguage={toggleLanguage} />
      <Hero language={language} />
      <About language={language} />
      <Calendar language={language} />
      <Menu language={language} />
      <Events language={language} />
      <Gallery language={language} />
      <Instagram language={language} />
      <Location language={language} />
      <Footer language={language} />
    </div>
  );
}
