import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Expertise from '../components/Expertise';
import FeaturedWork from '../components/FeaturedWork';
import Impact from '../components/Impact';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="homepage">
      <Header />
      <Hero scrollY={scrollY} />
      <About />
      <Experience />
      <Expertise />
      <FeaturedWork />
      <Impact />
      <Contact />
      <Footer />
    </div>
  );
};

export default HomePage;