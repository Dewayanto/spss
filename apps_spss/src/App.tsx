import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ParticleBackground } from '@/components/ParticleBackground';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/sections/Hero';
import { WorkflowNav } from '@/sections/WorkflowNav';
import { StepDetail } from '@/sections/StepDetail';
import { Features } from '@/sections/Features';
import { CTA } from '@/sections/CTA';
import { Footer } from '@/sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [activeStep, setActiveStep] = useState(1);
  const stepDetailRef = useRef<HTMLDivElement>(null);

  // Handle step change
  const handleStepClick = (step: number) => {
    setActiveStep(step);
    
    // Scroll to step detail
    if (stepDetailRef.current) {
      const navHeight = 80;
      const elementPosition = stepDetailRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Initialize smooth scroll
  useEffect(() => {
    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background">
      {/* Particle Background */}
      <ParticleBackground />

      {/* Navigation */}
      <Navigation activeStep={activeStep} onStepClick={handleStepClick} />

      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Section */}
        <Hero />

        {/* Workflow Navigation */}
        <WorkflowNav activeStep={activeStep} onStepClick={handleStepClick} />

        {/* Step Detail */}
        <div ref={stepDetailRef}>
          <StepDetail stepNumber={activeStep} />
        </div>

        {/* Features */}
        <Features />

        {/* CTA */}
        <CTA />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}

export default App;
