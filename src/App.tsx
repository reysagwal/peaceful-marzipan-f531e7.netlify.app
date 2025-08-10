import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemOutcome from './components/ProblemOutcome';
import Services from './components/Services';
import CaseHighlights from './components/CaseHighlights';
import LeadMagnet from './components/LeadMagnet';
import FAQ from './components/FAQ';
import Pricing from './components/Pricing';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatbotWidget from './components/ChatbotWidget';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main>
          <Hero />
          <ProblemOutcome />
          <Services />
          <CaseHighlights />
          <LeadMagnet />
          <FAQ />
          <Pricing />
          <About />
          <Contact />
        </main>
        <Footer />
        <ChatbotWidget />
      </div>
    </ThemeProvider>
  );
}

export default App;