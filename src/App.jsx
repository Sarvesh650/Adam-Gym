import React from 'react';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import About from './components/About';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import BMICalculator from './components/BMICalculator';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar />
      
      <main className="relative">
        <Hero />
        <Features />
        <About />
        <Pricing />
        <Gallery />
        <Reviews />
        <BMICalculator />
        <Contact />
      </main>
      
      <Footer />

      <WhatsAppButton />
    </div>
  );
}

export default App;
