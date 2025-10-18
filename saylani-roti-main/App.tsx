
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import RotiBankSection from './components/RotiBankSection';
import SmitSection from './components/SmitSection';
import CalendlySection from './components/CalendlySection';
import Footer from './components/Footer';
import Chatbot from './components/chatbot/Chatbot';

const App: React.FC = () => {
  return (
    <div className="font-sans">
      <Header />
      <main>
        <Hero />
        <RotiBankSection />
        <SmitSection />
        <CalendlySection />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default App;